/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  org.bukkit.command.CommandSender
 *  org.bukkit.entity.Player
 *  org.bukkit.event.Event
 *  org.bukkit.inventory.ItemStack
 */
package com.blockcraft.engine;

import org.bukkit.command.CommandSender;
import org.bukkit.entity.Player;
import org.bukkit.event.Event;
import org.bukkit.inventory.ItemStack;

public final class Context {
    public Player player;
    public CommandSender sender;
    public String[] args = new String[0];
    public Event event;
    public ItemStack item;
    public String itemId = "";
    public String raceId = "";
    public String abilityId = "";
    private int operations = 0;
    private int depth = 0;

    public Context(Player player, CommandSender commandSender, String[] stringArray, Event event, ItemStack itemStack) {
        this.player = player;
        this.sender = commandSender;
        this.args = stringArray == null ? new String[]{} : stringArray;
        this.event = event;
        this.item = itemStack;
    }

    public String arg(int n) {
        return n >= 0 && n < this.args.length ? this.args[n] : "";
    }

    public String replace(String string) {
        if (string == null) {
            return "";
        }
        String string2 = string;
        string2 = string2.replace("$player", this.player != null ? this.player.getName() : "");
        string2 = string2.replace("$uuid", this.player != null ? this.player.getUniqueId().toString() : "");
        string2 = string2.replace("$world", this.player != null ? this.player.getWorld().getName() : "");
        string2 = string2.replace("$x", this.player != null ? String.valueOf(this.player.getLocation().getBlockX()) : "");
        string2 = string2.replace("$y", this.player != null ? String.valueOf(this.player.getLocation().getBlockY()) : "");
        string2 = string2.replace("$z", this.player != null ? String.valueOf(this.player.getLocation().getBlockZ()) : "");
        string2 = string2.replace("$item", this.itemId == null ? "" : this.itemId);
        string2 = string2.replace("$level", this.player != null ? String.valueOf(this.player.getLevel()) : "");
        string2 = string2.replace("$health", this.player != null ? String.valueOf((int)this.player.getHealth()) : "");
        string2 = string2.replace("$argc", String.valueOf(this.args.length));
        string2 = string2.replace("$race", this.raceId == null ? "" : this.raceId);
        string2 = string2.replace("$ability", this.abilityId == null ? "" : this.abilityId);
        for (int i = 0; i < this.args.length; ++i) {
            string2 = string2.replace("$arg" + i, this.args[i]);
        }
        return string2;
    }

    public boolean consumeOperation() {
        ++this.operations;
        return this.operations < 500;
    }

    public boolean enterDepth() {
        ++this.depth;
        return this.depth < 12;
    }

    public void exitDepth() {
        this.depth = Math.max(0, this.depth - 1);
    }
}
