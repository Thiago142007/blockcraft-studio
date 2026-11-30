package com.blockcraft.engine;

import org.bukkit.command.CommandSender;
import org.bukkit.entity.Player;
import org.bukkit.event.Event;
import org.bukkit.inventory.ItemStack;

/** Contexto de uma execução de script. */
public final class Context {

    public Player player;
    public CommandSender sender;
    public String[] args = new String[0];
    public Event event;
    public ItemStack item;
    public String itemId = "";

    private int operations = 0;
    private int depth = 0;

    public Context(Player player, CommandSender sender, String[] args, Event event, ItemStack item) {
        this.player = player;
        this.sender = sender;
        this.args = args == null ? new String[0] : args;
        this.event = event;
        this.item = item;
    }

    public String arg(int index) {
        return index >= 0 && index < args.length ? args[index] : "";
    }

    /** Substitui placeholders por valores do contexto. */
    public String replace(String input) {
        if (input == null) return "";
        String out = input;
        out = out.replace("$player", player != null ? player.getName() : "");
        out = out.replace("$uuid", player != null ? player.getUniqueId().toString() : "");
        out = out.replace("$world", player != null ? player.getWorld().getName() : "");
        out = out.replace("$x", player != null ? String.valueOf(player.getLocation().getBlockX()) : "");
        out = out.replace("$y", player != null ? String.valueOf(player.getLocation().getBlockY()) : "");
        out = out.replace("$z", player != null ? String.valueOf(player.getLocation().getBlockZ()) : "");
        out = out.replace("$item", itemId == null ? "" : itemId);
        out = out.replace("$level", player != null ? String.valueOf(player.getLevel()) : "");
        out = out.replace("$health", player != null ? String.valueOf((int) player.getHealth()) : "");
        out = out.replace("$argc", String.valueOf(args.length));
        for (int i = 0; i < args.length; i++) {
            out = out.replace("$arg" + i, args[i]);
        }
        return out;
    }

    /** Limite de segurança contra loops acidentais. */
    public boolean consumeOperation() {
        operations++;
        return operations < 500;
    }

    public boolean enterDepth() {
        depth++;
        return depth < 12;
    }

    public void exitDepth() {
        depth = Math.max(0, depth - 1);
    }
}
