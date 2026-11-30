package com.blockcraft.engine;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.reflect.TypeToken;
import org.bukkit.Bukkit;
import org.bukkit.ChatColor;
import org.bukkit.command.Command;
import org.bukkit.command.CommandSender;
import org.bukkit.entity.Player;
import org.bukkit.plugin.java.JavaPlugin;

import java.io.File;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/** Motor universal: lê arquivos .mcplugin.json e registra comandos, eventos e itens. */
public final class BlockCraftEngine extends JavaPlugin {

    private final Gson gson = new Gson();
    private final List<JsonObject> loadedPlugins = new ArrayList<>();
    private final Map<String, JsonObject> itemDefs = new LinkedHashMap<>();

    private CommandRegistrar registrar;
    private ItemManager itemManager;
    private ScriptRunner runner;

    @Override
    public void onEnable() {
        File folder = getPluginFolder();
        if (!folder.exists() && !folder.mkdirs()) {
            getLogger().warning("Não foi possível criar a pasta " + folder.getPath());
        }
        saveDefaultConfig();

        registrar = new CommandRegistrar(this);
        itemManager = new ItemManager(this);
        runner = new ScriptRunner(this);

        getServer().getPluginManager().registerEvents(new ListenerHub(this), this);
        Objects.requireNonNull(getCommand("blockcraft")).setExecutor(this::handleEngineCommand);

        loadAll();
        getLogger().info("BlockCraftEngine ativo — " + loadedPlugins.size() + " plugin(s) carregado(s).");
    }

    @Override
    public void onDisable() {
        if (registrar != null) registrar.unregisterAll();
    }

    public File getPluginFolder() {
        return new File(getDataFolder(), "plugins");
    }

    public Gson getGson() {
        return gson;
    }

    public ScriptRunner getRunner() {
        return runner;
    }

    public ItemManager getItemManager() {
        return itemManager;
    }

    public List<JsonObject> getLoadedPlugins() {
        return Collections.unmodifiableList(loadedPlugins);
    }

    public JsonObject getItemDef(String id) {
        return itemDefs.get(id);
    }

    /** Recarrega o projeto embutido no JAR e todos os JSONs da pasta de plugins. */
    public void loadAll() {
        registrar.unregisterAll();
        loadedPlugins.clear();
        itemDefs.clear();

        try (InputStream embedded = getClass().getResourceAsStream("/blockcraft-embedded.json")) {
            if (embedded != null) {
                String content = new String(embedded.readAllBytes(), StandardCharsets.UTF_8);
                loadDefinition(content, "projeto embutido");
            }
        } catch (Exception exception) {
            getLogger().warning("Erro ao ler projeto embutido: " + exception.getMessage());
        }

        File[] files = getPluginFolder().listFiles((dir, name) -> name.toLowerCase().endsWith(".json"));
        if (files == null) return;
        for (File file : files) {
            try {
                loadDefinition(new String(Files.readAllBytes(file.toPath()), StandardCharsets.UTF_8), file.getName());
            } catch (Exception exception) {
                getLogger().warning("Erro ao carregar " + file.getName() + ": " + exception.getMessage());
            }
        }
    }

    /** Registra comandos, eventos e itens de uma definição JSON. */
    private void loadDefinition(String content, String source) {
        JsonObject root = gson.fromJson(content, JsonObject.class);
        if (root == null) throw new IllegalArgumentException("JSON vazio");
        String format = root.has("format") ? root.get("format").getAsString() : "";
        if (!format.startsWith("mcplugin@")) {
            getLogger().warning("Ignorando " + source + ": formato desconhecido (" + format + ")");
            return;
        }
        loadedPlugins.add(root);

        JsonArray items = root.getAsJsonArray("items");
        if (items != null) {
            for (JsonElement element : items) {
                JsonObject item = element.getAsJsonObject();
                String id = item.has("id") ? item.get("id").getAsString() : "";
                if (!id.isEmpty()) itemDefs.put(id, item);
            }
        }

        JsonArray commands = root.getAsJsonArray("commands");
        if (commands != null) {
            for (JsonElement element : commands) {
                JsonObject commandDef = element.getAsJsonObject();
                String name = commandDef.has("name") ? commandDef.get("name").getAsString() : "";
                if (name.isEmpty()) continue;
                String description = commandDef.has("description")
                        ? commandDef.get("description").getAsString() : "Comando BlockCraft";
                String permission = commandDef.has("permission")
                        ? commandDef.get("permission").getAsString() : "none";
                List<String> aliases = commandDef.has("aliases")
                        ? gson.fromJson(commandDef.get("aliases"), new TypeToken<List<String>>() {}.getType())
                        : Collections.emptyList();
                JsonArray body = commandDef.getAsJsonArray("body");
                if (body == null) body = new JsonArray();

                final JsonArray commandBody = body;
                registrar.register(name, description, permission, aliases, (sender, cmd, label, args) -> {
                    Player player = sender instanceof Player ? (Player) sender : null;
                    runner.run(commandBody, new Context(player, sender, args, null, null));
                    return true;
                });
            }
        }
    }

    private boolean handleEngineCommand(CommandSender sender, Command command, String label, String[] args) {
        if (args.length == 0) {
            sender.sendMessage(ChatColor.YELLOW + "Uso: /blockcraft <reload|list|give> [id] [jogador]");
            return true;
        }
        String sub = args[0].toLowerCase();
        if (sub.equals("reload")) {
            if (!sender.hasPermission("blockcraft.admin")) {
                sender.sendMessage(ChatColor.RED + "Sem permissão.");
                return true;
            }
            loadAll();
            sender.sendMessage(ChatColor.GREEN + "Plugins recarregados: " + loadedPlugins.size());
            return true;
        }
        if (sub.equals("list")) {
            sender.sendMessage(ChatColor.AQUA + "Plugins BlockCraft carregados: " + loadedPlugins.size());
            for (JsonObject plugin : loadedPlugins) {
                String name = plugin.has("name") ? plugin.get("name").getAsString() : "?";
                sender.sendMessage(ChatColor.GRAY + " - " + ChatColor.WHITE + name);
            }
            return true;
        }
        if (sub.equals("give")) {
            if (!sender.hasPermission("blockcraft.give")) {
                sender.sendMessage(ChatColor.RED + "Sem permissão.");
                return true;
            }
            if (args.length < 2) {
                sender.sendMessage(ChatColor.YELLOW + "Uso: /blockcraft give <id> [jogador]");
                return true;
            }
            Player target;
            if (args.length >= 3) {
                target = Bukkit.getPlayerExact(args[2]);
                if (target == null) {
                    sender.sendMessage(ChatColor.RED + "Jogador não encontrado.");
                    return true;
                }
            } else if (sender instanceof Player) {
                target = (Player) sender;
            } else {
                sender.sendMessage(ChatColor.YELLOW + "Especifique o jogador: /blockcraft give <id> <jogador>");
                return true;
            }
            if (itemDefs.get(args[1]) == null) {
                sender.sendMessage(ChatColor.RED + "Item não encontrado: " + args[1]);
                return true;
            }
            target.getInventory().addItem(itemManager.create(args[1]));
            sender.sendMessage(ChatColor.GREEN + "Item entregue a " + target.getName() + ".");
            return true;
        }
        sender.sendMessage(ChatColor.RED + "Subcomando desconhecido: " + sub);
        return true;
    }
}
