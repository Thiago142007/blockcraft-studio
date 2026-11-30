package com.blockcraft.engine;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import org.bukkit.Bukkit;
import org.bukkit.event.EventHandler;
import org.bukkit.event.Listener;
import org.bukkit.event.block.Action;
import org.bukkit.event.block.BlockBreakEvent;
import org.bukkit.event.block.BlockPlaceEvent;
import org.bukkit.event.entity.PlayerDeathEvent;
import org.bukkit.event.player.AsyncPlayerChatEvent;
import org.bukkit.event.player.PlayerInteractEvent;
import org.bukkit.event.player.PlayerJoinEvent;
import org.bukkit.event.player.PlayerQuitEvent;
import org.bukkit.event.player.PlayerRespawnEvent;
import org.bukkit.inventory.ItemStack;

/** Despacha eventos do Bukkit para os blocos de evento dos projetos. */
public final class ListenerHub implements Listener {

    private final BlockCraftEngine plugin;

    public ListenerHub(BlockCraftEngine plugin) {
        this.plugin = plugin;
    }

    @EventHandler
    public void onJoin(PlayerJoinEvent event) {
        dispatch("player_join", "", new Context(event.getPlayer(), event.getPlayer(), null, event, null));
    }

    @EventHandler
    public void onQuit(PlayerQuitEvent event) {
        dispatch("player_quit", "", new Context(event.getPlayer(), event.getPlayer(), null, event, null));
    }

    @EventHandler
    public void onRespawn(PlayerRespawnEvent event) {
        dispatch("player_respawn", "", new Context(event.getPlayer(), event.getPlayer(), null, event, null));
    }

    @EventHandler
    public void onChat(AsyncPlayerChatEvent event) {
        final String message = event.getMessage();
        final Context context = new Context(event.getPlayer(), event.getPlayer(), null, event, null);
        // Ações do Bukkit precisam rodar na thread principal.
        Bukkit.getScheduler().runTask(plugin, () -> dispatch("player_chat", message, context));
    }

    @EventHandler
    public void onBreak(BlockBreakEvent event) {
        dispatch("block_break", event.getBlock().getType().name(),
                new Context(event.getPlayer(), event.getPlayer(), null, event, null));
    }

    @EventHandler
    public void onPlace(BlockPlaceEvent event) {
        dispatch("block_place", event.getBlock().getType().name(),
                new Context(event.getPlayer(), event.getPlayer(), null, event, null));
    }

    @EventHandler
    public void onDeath(PlayerDeathEvent event) {
        dispatch("player_death", "", new Context(event.getEntity(), event.getEntity(), null, event, null));
    }

    @EventHandler
    public void onInteract(PlayerInteractEvent event) {
        ItemStack held = event.getItem();
        if (held == null) return;
        Action action = event.getAction();
        String trigger;
        if (action == Action.RIGHT_CLICK_AIR || action == Action.RIGHT_CLICK_BLOCK) trigger = "right_click";
        else if (action == Action.LEFT_CLICK_AIR || action == Action.LEFT_CLICK_BLOCK) trigger = "left_click";
        else return;

        JsonArray body = plugin.getItemManager().abilitiesFor(held, trigger);
        if (body == null) return;
        Context context = new Context(event.getPlayer(), event.getPlayer(), null, event, held);
        context.itemId = plugin.getItemManager().idOf(held);
        plugin.getRunner().run(body, context);
    }

    /** Executa todos os eventos compatíveis com o gatilho e o filtro. */
    private void dispatch(String trigger, String filterValue, Context context) {
        for (JsonObject definition : plugin.getLoadedPlugins()) {
            JsonArray events = definition.getAsJsonArray("events");
            if (events == null) continue;
            for (JsonElement element : events) {
                if (!element.isJsonObject()) continue;
                JsonObject event = element.getAsJsonObject();
                String type = event.has("trigger") ? event.get("trigger").getAsString() : "";
                if (!type.equals(trigger)) continue;

                String filter = event.has("filter") ? event.get("filter").getAsString() : "";
                if (!filter.isEmpty()) {
                    String value = filterValue == null ? "" : filterValue.toLowerCase();
                    if (value.indexOf(filter.toLowerCase()) < 0) continue;
                }
                plugin.getRunner().run(event.getAsJsonArray("body"), context);
            }
        }
    }
}
