package com.blockcraft.engine;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import org.bukkit.entity.Player;
import org.bukkit.event.EventHandler;
import org.bukkit.event.Listener;
import org.bukkit.event.block.Action;
import org.bukkit.event.entity.EntityDamageByEntityEvent;
import org.bukkit.event.entity.EntityDeathEvent;
import org.bukkit.event.player.PlayerInteractEvent;
import org.bukkit.event.player.PlayerItemHeldEvent;
import org.bukkit.event.player.PlayerToggleSneakEvent;
import org.bukkit.event.player.PlayerToggleSprintEvent;

import java.util.LinkedHashMap;
import java.util.Map;

/** Habilidades ativadas por cliques sem item, agachar, correr, dano, kill ou atalho. */
public final class AbilityManager implements Listener {

    private final BlockCraftEngine plugin;
    private final Map<String, JsonObject> definitions = new LinkedHashMap<>();
    private final Map<String, Long> cooldowns = new LinkedHashMap<>();

    public AbilityManager(BlockCraftEngine plugin) { this.plugin = plugin; }

    public Map<String, JsonObject> getDefinitions() { return definitions; }
    public void clear() { definitions.clear(); cooldowns.clear(); }

    public void setCooldown(Player player, String abilityId, int seconds) {
        if (player == null || abilityId == null) return;
        cooldowns.put(player.getUniqueId() + ":" + abilityId,
                System.currentTimeMillis() + Math.max(0, seconds) * 1000L);
    }

    public void trigger(Player player, JsonObject ability, String type, org.bukkit.event.Event event) {
        if (player == null || ability == null) return;
        String trigger = ability.has("trigger") ? ability.get("trigger").getAsString() : "";
        if (!trigger.equals(type)) return;

        String race = ability.has("race") ? ability.get("race").getAsString() : "";
        if (!race.isEmpty() && !race.equalsIgnoreCase(plugin.getRpgManager().raceId(player))) return;

        String id = ability.has("id") ? ability.get("id").getAsString() : "";
        String key = player.getUniqueId() + ":" + id;
        long now = System.currentTimeMillis();
        Long until = cooldowns.get(key);
        if (until != null && until > now) return;

        int cost = ability.has("cost") ? Math.max(0, ability.get("cost").getAsInt()) : 0;
        if (cost > 0) {
            if (player.getLevel() < cost) return;
            player.setLevel(player.getLevel() - cost);
        }
        int cooldown = ability.has("cooldown") ? Math.max(0, ability.get("cooldown").getAsInt()) : 0;
        if (cooldown > 0) cooldowns.put(key, now + cooldown * 1000L);

        JsonArray body = ability.getAsJsonArray("body");
        if (body == null) return;
        Context context = new Context(player, player, new String[0], event, null);
        context.abilityId = id;
        context.raceId = plugin.getRpgManager().raceId(player);
        plugin.getRunner().run(body, context);
    }

    private void triggerAll(Player player, String type, org.bukkit.event.Event event) {
        for (JsonObject ability : definitions.values()) trigger(player, ability, type, event);
    }

    @EventHandler
    public void onInteract(PlayerInteractEvent event) {
        if (event.getItem() != null && !event.getItem().getType().isAir()) return;
        Action action = event.getAction();
        if (action == Action.RIGHT_CLICK_AIR || action == Action.RIGHT_CLICK_BLOCK) {
            triggerAll(event.getPlayer(), "right_click", event);
        } else if (action == Action.LEFT_CLICK_AIR || action == Action.LEFT_CLICK_BLOCK) {
            triggerAll(event.getPlayer(), "left_click", event);
        }
    }

    @EventHandler
    public void onSneak(PlayerToggleSneakEvent event) {
        if (event.isSneaking()) triggerAll(event.getPlayer(), "sneak", event);
    }

    @EventHandler
    public void onSprint(PlayerToggleSprintEvent event) {
        if (event.isSprinting()) triggerAll(event.getPlayer(), "sprint", event);
    }

    @EventHandler
    public void onSlot(PlayerItemHeldEvent event) {
        triggerAll(event.getPlayer(), "slot_change", event);
    }

    @EventHandler
    public void onDamage(EntityDamageByEntityEvent event) {
        if (event.getDamager() instanceof Player) {
            triggerAll((Player) event.getDamager(), "damage", event);
        }
    }

    @EventHandler
    public void onKill(EntityDeathEvent event) {
        Player killer = event.getEntity().getKiller();
        if (killer != null) triggerAll(killer, "kill", event);
    }
}
