package com.blockcraft.engine;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import org.bukkit.entity.Player;
import org.bukkit.event.EventHandler;
import org.bukkit.event.Listener;
import org.bukkit.event.player.PlayerChatEvent;
import org.bukkit.event.player.PlayerInteractEvent;
import org.bukkit.event.player.PlayerJoinEvent;

/** Executa regras de sistemas genéricos em eventos comuns. */
public final class SystemHub implements Listener {

    private final BlockCraftEngine plugin;

    public SystemHub(BlockCraftEngine plugin) { this.plugin = plugin; }

    @EventHandler
    public void onJoin(PlayerJoinEvent event) {
        run(event.getPlayer(), "join", event);
    }

    @EventHandler
    public void onChat(PlayerChatEvent event) {
        run(event.getPlayer(), "chat", event);
    }

    @EventHandler
    public void onInteract(PlayerInteractEvent event) {
        if (event.getItem() != null && !event.getItem().getType().isAir()) return;
        run(event.getPlayer(), "click", event);
    }

    private void run(Player player, String eventName, org.bukkit.event.Event event) {
        if (player == null) return;
        Context context = new Context(player, player, new String[0], event, null);
        context.raceId = plugin.getRpgManager().raceId(player);
        for (JsonObject system : plugin.getSystems()) {
            JsonArray rules = system.getAsJsonArray("rules");
            if (rules == null) continue;
            for (JsonElement element : rules) {
                if (!element.isJsonObject()) continue;
                JsonObject rule = element.getAsJsonObject();
                String trigger = rule.has("trigger") ? rule.get("trigger").getAsString() : "join";
                if (!trigger.equals(eventName)) continue;
                plugin.getRunner().checkRule(rule, context);
            }
        }
    }
}
