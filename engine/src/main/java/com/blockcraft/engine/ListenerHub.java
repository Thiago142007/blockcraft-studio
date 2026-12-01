/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.google.gson.JsonArray
 *  com.google.gson.JsonElement
 *  com.google.gson.JsonObject
 *  org.bukkit.Bukkit
 *  org.bukkit.command.CommandSender
 *  org.bukkit.event.Event
 *  org.bukkit.event.EventHandler
 *  org.bukkit.event.Listener
 *  org.bukkit.event.block.Action
 *  org.bukkit.event.block.BlockBreakEvent
 *  org.bukkit.event.block.BlockPlaceEvent
 *  org.bukkit.event.entity.PlayerDeathEvent
 *  org.bukkit.event.inventory.InventoryClickEvent
 *  org.bukkit.event.inventory.InventoryDragEvent
 *  org.bukkit.event.player.AsyncPlayerChatEvent
 *  org.bukkit.event.player.PlayerInteractEvent
 *  org.bukkit.event.player.PlayerJoinEvent
 *  org.bukkit.event.player.PlayerQuitEvent
 *  org.bukkit.event.player.PlayerRespawnEvent
 *  org.bukkit.inventory.ItemStack
 *  org.bukkit.plugin.Plugin
 */
package com.blockcraft.engine;

import com.blockcraft.engine.BlockCraftEngine;
import com.blockcraft.engine.Context;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import org.bukkit.Bukkit;
import org.bukkit.command.CommandSender;
import org.bukkit.event.Event;
import org.bukkit.event.EventHandler;
import org.bukkit.event.Listener;
import org.bukkit.event.block.Action;
import org.bukkit.event.block.BlockBreakEvent;
import org.bukkit.event.block.BlockPlaceEvent;
import org.bukkit.event.entity.PlayerDeathEvent;
import org.bukkit.event.inventory.InventoryClickEvent;
import org.bukkit.event.inventory.InventoryDragEvent;
import org.bukkit.event.player.AsyncPlayerChatEvent;
import org.bukkit.event.player.PlayerInteractEvent;
import org.bukkit.event.player.PlayerJoinEvent;
import org.bukkit.event.player.PlayerQuitEvent;
import org.bukkit.event.player.PlayerRespawnEvent;
import org.bukkit.inventory.ItemStack;
import org.bukkit.plugin.Plugin;

public final class ListenerHub
implements Listener {
    private final BlockCraftEngine plugin;

    public ListenerHub(BlockCraftEngine blockCraftEngine) {
        this.plugin = blockCraftEngine;
    }

    @EventHandler
    public void onJoin(PlayerJoinEvent playerJoinEvent) {
        this.plugin.getRpgManager().applyPassive(playerJoinEvent.getPlayer());
        this.dispatch("player_join", "", new Context(playerJoinEvent.getPlayer(), (CommandSender)playerJoinEvent.getPlayer(), null, (Event)playerJoinEvent, null));
    }

    @EventHandler
    public void onQuit(PlayerQuitEvent playerQuitEvent) {
        this.dispatch("player_quit", "", new Context(playerQuitEvent.getPlayer(), (CommandSender)playerQuitEvent.getPlayer(), null, (Event)playerQuitEvent, null));
    }

    @EventHandler
    public void onRespawn(PlayerRespawnEvent playerRespawnEvent) {
        this.dispatch("player_respawn", "", new Context(playerRespawnEvent.getPlayer(), (CommandSender)playerRespawnEvent.getPlayer(), null, (Event)playerRespawnEvent, null));
    }

    @EventHandler
    public void onChat(AsyncPlayerChatEvent asyncPlayerChatEvent) {
        String string = asyncPlayerChatEvent.getMessage();
        if (this.plugin.getRunner().consumeFunction(asyncPlayerChatEvent.getPlayer(), string)) {
            asyncPlayerChatEvent.setCancelled(true);
            return;
        }
        Context context = new Context(asyncPlayerChatEvent.getPlayer(), (CommandSender)asyncPlayerChatEvent.getPlayer(), null, (Event)asyncPlayerChatEvent, null);
        Bukkit.getScheduler().runTask((Plugin)this.plugin, () -> this.dispatch("player_chat", string, context));
    }

    @EventHandler
    public void onBreak(BlockBreakEvent blockBreakEvent) {
        ItemStack itemStack = blockBreakEvent.getPlayer().getInventory().getItemInMainHand();
        Context context = new Context(blockBreakEvent.getPlayer(), (CommandSender)blockBreakEvent.getPlayer(), null, (Event)blockBreakEvent, itemStack);
        context.itemId = this.plugin.getItemManager().idOf(itemStack);
        this.dispatch("block_break", blockBreakEvent.getBlock().getType().name(), context);
        this.runAbilities(itemStack, "block_break", context);
    }

    @EventHandler
    public void onPlace(BlockPlaceEvent blockPlaceEvent) {
        this.dispatch("block_place", blockPlaceEvent.getBlock().getType().name(), new Context(blockPlaceEvent.getPlayer(), (CommandSender)blockPlaceEvent.getPlayer(), null, (Event)blockPlaceEvent, null));
    }

    @EventHandler
    public void onDeath(PlayerDeathEvent playerDeathEvent) {
        this.dispatch("player_death", "", new Context(playerDeathEvent.getEntity(), (CommandSender)playerDeathEvent.getEntity(), null, (Event)playerDeathEvent, null));
    }

    @EventHandler
    public void onInteract(PlayerInteractEvent playerInteractEvent) {
        String string;
        ItemStack itemStack = playerInteractEvent.getItem();
        if (itemStack == null) {
            return;
        }
        Action action = playerInteractEvent.getAction();
        if (action == Action.RIGHT_CLICK_AIR || action == Action.RIGHT_CLICK_BLOCK) {
            string = "right_click";
        } else if (action == Action.LEFT_CLICK_AIR || action == Action.LEFT_CLICK_BLOCK) {
            string = "left_click";
        } else {
            return;
        }
        Context context = new Context(playerInteractEvent.getPlayer(), (CommandSender)playerInteractEvent.getPlayer(), null, (Event)playerInteractEvent, itemStack);
        context.itemId = this.plugin.getItemManager().idOf(itemStack);
        this.runAbilities(itemStack, string, context);
    }

    @EventHandler
    public void onInventoryClick(InventoryClickEvent inventoryClickEvent) {
        this.plugin.getGuiManager().handleClick(inventoryClickEvent);
    }

    @EventHandler
    public void onInventoryDrag(InventoryDragEvent inventoryDragEvent) {
        this.plugin.getGuiManager().handleDrag(inventoryDragEvent);
    }

    private void runAbilities(ItemStack itemStack, String string, Context context) {
        if (itemStack == null) {
            return;
        }
        for (JsonArray jsonArray : this.plugin.getItemManager().abilitiesListFor(itemStack, string)) {
            this.plugin.getRunner().run(jsonArray, context);
        }
        for (JsonArray jsonArray : this.plugin.getEnchantmentManager().abilities(itemStack, string)) {
            this.plugin.getRunner().run(jsonArray, context);
        }
    }

    private void dispatch(String string, String string2, Context context) {
        for (JsonObject jsonObject : this.plugin.getLoadedPlugins()) {
            JsonArray jsonArray = jsonObject.getAsJsonArray("events");
            if (jsonArray == null) continue;
            for (JsonElement jsonElement : jsonArray) {
                String string3;
                JsonObject jsonObject2;
                String string4;
                if (!jsonElement.isJsonObject() || !(string4 = (jsonObject2 = jsonElement.getAsJsonObject()).has("trigger") ? jsonObject2.get("trigger").getAsString() : "").equals(string)) continue;
                String string5 = string3 = jsonObject2.has("filter") ? jsonObject2.get("filter").getAsString() : "";
                if (!string3.isEmpty()) {
                    String string6;
                    String string7 = string6 = string2 == null ? "" : string2.toLowerCase();
                    if (string6.indexOf(string3.toLowerCase()) < 0) continue;
                }
                this.plugin.getRunner().run(jsonObject2.getAsJsonArray("body"), context);
            }
        }
    }
}
