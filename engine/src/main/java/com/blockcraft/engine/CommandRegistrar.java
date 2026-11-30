package com.blockcraft.engine;

import org.bukkit.Bukkit;
import org.bukkit.command.Command;
import org.bukkit.command.CommandExecutor;
import org.bukkit.command.CommandMap;
import org.bukkit.command.PluginCommand;
import org.bukkit.plugin.Plugin;

import java.lang.reflect.Constructor;
import java.lang.reflect.Field;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/** Registro dinâmico de comandos via CommandMap (sem precisar declarar no plugin.yml). */
public final class CommandRegistrar {

    private final BlockCraftEngine plugin;
    private final CommandMap commandMap;
    private final Set<String> registered = new HashSet<>();

    public CommandRegistrar(BlockCraftEngine plugin) {
        this.plugin = plugin;
        CommandMap found = null;
        try {
            Field field = Bukkit.getPluginManager().getClass().getDeclaredField("commandMap");
            field.setAccessible(true);
            found = (CommandMap) field.get(Bukkit.getPluginManager());
        } catch (ReflectiveOperationException exception) {
            plugin.getLogger().severe("Não foi possível acessar o CommandMap: " + exception.getMessage());
        }
        this.commandMap = found;
    }

    public void register(String name, String description, String permission,
                         List<String> aliases, CommandExecutor executor) {
        if (commandMap == null) return;
        String key = name.toLowerCase(Locale.ROOT);
        try {
            PluginCommand command = newCommand(name);
            command.setDescription(description);
            command.setPermission("none".equals(permission) || permission.isEmpty() ? null : permission);
            if (aliases != null) command.setAliases(aliases);
            command.setExecutor(executor);
            commandMap.register("blockcraft", command);
            registered.add(key);
        } catch (ReflectiveOperationException exception) {
            plugin.getLogger().warning("Falha ao registrar /" + name + ": " + exception.getMessage());
        }
    }

    /** O construtor não é público em todas as versões do Bukkit. */
    private PluginCommand newCommand(String name) throws ReflectiveOperationException {
        Constructor<PluginCommand> constructor =
                PluginCommand.class.getDeclaredConstructor(String.class, Plugin.class);
        constructor.setAccessible(true);
        return constructor.newInstance(name, plugin);
    }

    public void unregisterAll() {
        if (commandMap == null) {
            registered.clear();
            return;
        }
        for (String name : registered) {
            Command command = commandMap.getCommand(name);
            if (command == null) continue;
            try {
                command.unregister(commandMap);
                Field field = commandMap.getClass().getDeclaredField("knownCommands");
                field.setAccessible(true);
                @SuppressWarnings("unchecked")
                Map<String, Command> known = (Map<String, Command>) field.get(commandMap);
                known.remove(name);
                for (String alias : command.getAliases()) known.remove(alias);
            } catch (ReflectiveOperationException exception) {
                plugin.getLogger().warning("Falha ao remover comando " + name + ": " + exception.getMessage());
            }
        }
        registered.clear();
    }
}
