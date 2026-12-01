/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  org.bukkit.Bukkit
 *  org.bukkit.command.Command
 *  org.bukkit.command.CommandExecutor
 *  org.bukkit.command.CommandMap
 *  org.bukkit.command.PluginCommand
 *  org.bukkit.plugin.Plugin
 */
package com.blockcraft.engine;

import com.blockcraft.engine.BlockCraftEngine;
import java.lang.reflect.Constructor;
import java.lang.reflect.Field;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import org.bukkit.Bukkit;
import org.bukkit.command.Command;
import org.bukkit.command.CommandExecutor;
import org.bukkit.command.CommandMap;
import org.bukkit.command.PluginCommand;
import org.bukkit.plugin.Plugin;

public final class CommandRegistrar {
    private final BlockCraftEngine plugin;
    private final CommandMap commandMap;
    private final Set<String> registered = new HashSet<String>();

    public CommandRegistrar(BlockCraftEngine blockCraftEngine) {
        this.plugin = blockCraftEngine;
        CommandMap commandMap = null;
        try {
            Field field = Bukkit.getPluginManager().getClass().getDeclaredField("commandMap");
            field.setAccessible(true);
            commandMap = (CommandMap)field.get(Bukkit.getPluginManager());
        }
        catch (ReflectiveOperationException reflectiveOperationException) {
            blockCraftEngine.getLogger().severe("N\u00e3o foi poss\u00edvel acessar o CommandMap: " + reflectiveOperationException.getMessage());
        }
        this.commandMap = commandMap;
    }

    public void register(String string, String string2, String string3, List<String> list, CommandExecutor commandExecutor) {
        if (this.commandMap == null) {
            return;
        }
        String string4 = string.toLowerCase(Locale.ROOT);
        try {
            PluginCommand pluginCommand = this.newCommand(string);
            pluginCommand.setDescription(string2);
            pluginCommand.setPermission("none".equals(string3) || string3.isEmpty() ? null : string3);
            if (list != null) {
                pluginCommand.setAliases(list);
            }
            pluginCommand.setExecutor(commandExecutor);
            this.commandMap.register("blockcraft", (Command)pluginCommand);
            this.registered.add(string4);
        }
        catch (ReflectiveOperationException reflectiveOperationException) {
            this.plugin.getLogger().warning("Falha ao registrar /" + string + ": " + reflectiveOperationException.getMessage());
        }
    }

    private PluginCommand newCommand(String string) throws ReflectiveOperationException {
        Constructor constructor = PluginCommand.class.getDeclaredConstructor(String.class, Plugin.class);
        constructor.setAccessible(true);
        return (PluginCommand)constructor.newInstance(new Object[]{string, this.plugin});
    }

    public void unregisterAll() {
        if (this.commandMap == null) {
            this.registered.clear();
            return;
        }
        for (String string : this.registered) {
            Command command = this.commandMap.getCommand(string);
            if (command == null) continue;
            try {
                command.unregister(this.commandMap);
                Field field = this.commandMap.getClass().getDeclaredField("knownCommands");
                field.setAccessible(true);
                Map map = (Map)field.get(this.commandMap);
                map.remove(string);
                for (String string2 : command.getAliases()) {
                    map.remove(string2);
                }
            }
            catch (ReflectiveOperationException reflectiveOperationException) {
                this.plugin.getLogger().warning("Falha ao remover comando " + string + ": " + reflectiveOperationException.getMessage());
            }
        }
        this.registered.clear();
    }
}
