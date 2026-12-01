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

/** Motor universal: lê projetos .mcplugin.json e registra comandos, eventos, itens, raças e habilidades. */
public final class BlockCraftEngine extends JavaPlugin {

    private final Gson gson = new Gson();
    private final List<JsonObject> loadedPlugins = new ArrayList<>();
    private final Map<String, JsonObject> itemDefs = new LinkedHashMap<>();
    private final Map<String, JsonObject> enchantDefs = new LinkedHashMap<>();
    private final Map<String, JsonObject> guiDefs = new LinkedHashMap<>();
    private final List<JsonObject> systems = new ArrayList<>();

    private CommandRegistrar registrar;
    private ItemManager itemManager;
    private EnchantmentManager enchantmentManager;
    private MiningManager miningManager;
    private GuiManager guiManager;
    private ScriptRunner runner;
    private RpgManager rpgManager;
    private AbilityManager abilityManager;
    private DisplayManager displayManager;

    @Override
    public void onEnable() {
        File folder = getPluginFolder();
        if (!folder.exists() && !folder.mkdirs()) {
            getLogger().warning("Não foi possível criar a pasta " + folder.getPath());
        }
        saveDefaultConfig();

        registrar = new CommandRegistrar(this);
        itemManager = new ItemManager(this);
        enchantmentManager = new EnchantmentManager(this);
        miningManager = new MiningManager();
        guiManager = new GuiManager(this);
        runner = new ScriptRunner(this);
        rpgManager = new RpgManager(this);
        abilityManager = new AbilityManager(this);
        displayManager = new DisplayManager(this);

        getServer().getPluginManager().registerEvents(new ListenerHub(this), this);
        getServer().getPluginManager().registerEvents(abilityManager, this);
        getServer().getPluginManager().registerEvents(displayManager, this);
        getServer().getPluginManager().registerEvents(new SystemHub(this), this);
        Objects.requireNonNull(getCommand("blockcraft")).setExecutor(this::handleEngineCommand);

        loadAll();
        getLogger().info("BlockCraftEngine ativo — " + loadedPlugins.size() + " plugin(s) carregado(s).");
    }

    @Override
    public void onDisable() {
        if (registrar != null) registrar.unregisterAll();
        if (displayManager != null) displayManager.clear();
        if (abilityManager != null) abilityManager.clear();
    }

    public File getPluginFolder() { return new File(getDataFolder(), "plugins"); }
    public Gson getGson() { return gson; }
    public ScriptRunner getRunner() { return runner; }
    public ItemManager getItemManager() { return itemManager; }
    public EnchantmentManager getEnchantmentManager() { return enchantmentManager; }
    public MiningManager getMiningManager() { return miningManager; }
    public GuiManager getGuiManager() { return guiManager; }
    public RpgManager getRpgManager() { return rpgManager; }
    public AbilityManager getAbilityManager() { return abilityManager; }
    public DisplayManager getDisplayManager() { return displayManager; }

    public JsonObject getEnchantDef(String id) { return id == null ? null : enchantDefs.get(id.toLowerCase()); }
    public JsonObject getGuiDef(String id) { return id == null ? null : guiDefs.get(id.toLowerCase()); }
    public JsonObject getItemDef(String id) { return itemDefs.get(id); }
    public List<JsonObject> getLoadedPlugins() { return Collections.unmodifiableList(loadedPlugins); }
    public List<JsonObject> getSystems() { return Collections.unmodifiableList(systems); }

    /** Recarrega o projeto embutido e todos os JSONs da pasta. */
    public void loadAll() {
        registrar.unregisterAll();
        loadedPlugins.clear();
        itemDefs.clear();
        enchantDefs.clear();
        guiDefs.clear();
        systems.clear();
        rpgManager.clear();
        abilityManager.clear();
        displayManager.clearDefinitions();

        try (InputStream embedded = getClass().getResourceAsStream("/blockcraft-embedded.json")) {
            if (embedded != null) {
                loadDefinition(new String(embedded.readAllBytes(), StandardCharsets.UTF_8), "projeto embutido");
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

    private void loadDefinition(String content, String source) {
        JsonObject root = gson.fromJson(content, JsonObject.class);
        if (root == null) throw new IllegalArgumentException("JSON vazio");
        String format = root.has("format") ? root.get("format").getAsString() : "";
        if (!format.startsWith("mcplugin@")) {
            getLogger().warning("Ignorando " + source + ": formato desconhecido (" + format + ")");
            return;
        }
        loadedPlugins.add(root);

        readMap(root.getAsJsonArray("items"), itemDefs, false);
        readMap(root.getAsJsonArray("enchantments"), enchantDefs, true);
        readMap(root.getAsJsonArray("guis"), guiDefs, true);
        readMap(root.getAsJsonArray("races"), rpgManager.getRaces(), true);
        readMap(root.getAsJsonArray("abilities"), abilityManager.getDefinitions(), true);
        readMap(root.getAsJsonArray("displays"), displayManager.getDefinitions(), true);
        readMap(root.getAsJsonArray("projectiles"), displayManager.getProjectiles(), true);

        JsonArray systemArray = root.getAsJsonArray("systems");
        if (systemArray != null) {
            for (JsonElement element : systemArray) {
                if (element.isJsonObject()) systems.add(element.getAsJsonObject());
            }
        }

        JsonArray abilities = root.getAsJsonArray("abilities");
        if (abilities != null) {
            for (JsonElement element : abilities) {
                if (!element.isJsonObject()) continue;
                JsonObject ability = element.getAsJsonObject();
                String id = ability.has("id") ? ability.get("id").getAsString() : "";
                if (id.isEmpty()) continue;
                String shortcut = ability.has("shortcut") ? ability.get("shortcut").getAsString() : "";
                if (!shortcut.isEmpty()) {
                    final JsonObject definition = ability;
                    registrar.register(shortcut.toLowerCase(), "Habilidade BlockCraft", "none", Collections.emptyList(),
                            (sender, command, label, args) -> {
                                Player player = sender instanceof Player ? (Player) sender : null;
                                abilityManager.trigger(player, definition, "command", null);
                                return true;
                            });
                }
            }
        }

        JsonArray commands = root.getAsJsonArray("commands");
        if (commands == null) return;
        for (JsonElement element : commands) {
            if (!element.isJsonObject()) continue;
            JsonObject commandDef = element.getAsJsonObject();
            String name = commandDef.has("name") ? commandDef.get("name").getAsString() : "";
            if (name.isEmpty()) continue;
            String description = commandDef.has("description") ? commandDef.get("description").getAsString() : "Comando BlockCraft";
            String permission = commandDef.has("permission") ? commandDef.get("permission").getAsString() : "none";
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

    private void readMap(JsonArray array, Map<String, JsonObject> target, boolean lowercase) {
        if (array == null) return;
        for (JsonElement element : array) {
            if (!element.isJsonObject()) continue;
            JsonObject object = element.getAsJsonObject();
            String id = object.has("id") ? object.get("id").getAsString() : "";
            if (id.isEmpty()) continue;
            target.put(lowercase ? id.toLowerCase() : id, object);
        }
    }

    private boolean handleEngineCommand(CommandSender sender, Command command, String label, String[] args) {
        if (args.length == 0) {
            sender.sendMessage(ChatColor.YELLOW + "Uso: /blockcraft <reload|list|give|race>");
            return true;
        }
        String sub = args[0].toLowerCase();
        if (sub.equals("reload")) {
            if (!sender.hasPermission("blockcraft.admin")) { sender.sendMessage(ChatColor.RED + "Sem permissão."); return true; }
            loadAll();
            sender.sendMessage(ChatColor.GREEN + "Plugins recarregados: " + loadedPlugins.size());
            return true;
        }
        if (sub.equals("list")) {
            sender.sendMessage(ChatColor.AQUA + "Plugins BlockCraft carregados: " + loadedPlugins.size());
            for (JsonObject plugin : loadedPlugins) {
                sender.sendMessage(ChatColor.GRAY + " - " + ChatColor.WHITE +
                        (plugin.has("name") ? plugin.get("name").getAsString() : "?"));
            }
            return true;
        }
        if (sub.equals("race")) {
            if (!(sender instanceof Player)) { sender.sendMessage("Apenas jogadores."); return true; }
            Player player = (Player) sender;
            if (args.length >= 2 && player.hasPermission("blockcraft.admin")) {
                rpgManager.setRace(player, args[1]);
                sender.sendMessage(ChatColor.GREEN + "Raça definida: " + rpgManager.raceName(player));
            } else {
                sender.sendMessage(ChatColor.AQUA + "Sua raça: " + rpgManager.raceName(player));
            }
            return true;
        }
        if (sub.equals("give")) {
            if (!sender.hasPermission("blockcraft.give")) { sender.sendMessage(ChatColor.RED + "Sem permissão."); return true; }
            if (args.length < 2) { sender.sendMessage(ChatColor.YELLOW + "Uso: /blockcraft give <id> [jogador]"); return true; }
            Player target;
            if (args.length >= 3) {
                target = Bukkit.getPlayerExact(args[2]);
                if (target == null) { sender.sendMessage(ChatColor.RED + "Jogador não encontrado."); return true; }
            } else if (sender instanceof Player) {
                target = (Player) sender;
            } else {
                sender.sendMessage(ChatColor.YELLOW + "Especifique o jogador."); return true;
            }
            if (itemDefs.get(args[1]) == null) { sender.sendMessage(ChatColor.RED + "Item não encontrado: " + args[1]); return true; }
            target.getInventory().addItem(itemManager.create(args[1]));
            sender.sendMessage(ChatColor.GREEN + "Item entregue a " + target.getName() + ".");
            return true;
        }
        sender.sendMessage(ChatColor.RED + "Subcomando desconhecido: " + sub);
        return true;
    }
}
