package com.blockcraft.engine;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import org.bukkit.NamespacedKey;
import org.bukkit.entity.Player;
import org.bukkit.persistence.PersistentDataType;
import org.bukkit.plugin.Plugin;

import java.util.LinkedHashMap;
import java.util.Map;

/** Guarda as raças e a raça atual de cada jogador no PDC. */
public final class RpgManager {

    private final BlockCraftEngine plugin;
    private final NamespacedKey key;
    private final Map<String, JsonObject> races = new LinkedHashMap<>();

    public RpgManager(BlockCraftEngine plugin) {
        this.plugin = plugin;
        this.key = new NamespacedKey((Plugin) plugin, "race");
    }

    public Map<String, JsonObject> getRaces() { return races; }
    public void clear() { races.clear(); }

    public String raceId(Player player) {
        if (player == null || !player.getPersistentDataContainer().has(key, PersistentDataType.STRING)) return "";
        String id = player.getPersistentDataContainer().get(key, PersistentDataType.STRING);
        return id == null ? "" : id;
    }

    public JsonObject race(Player player) {
        String id = raceId(player);
        return id.isEmpty() ? null : races.get(id.toLowerCase());
    }

    public String raceName(Player player) {
        JsonObject def = race(player);
        return def == null ? "Nenhuma" : (def.has("name") ? def.get("name").getAsString() : raceId(player));
    }

    public void setRace(Player player, String id) {
        if (player == null || id == null) return;
        String keyId = id.toLowerCase();
        if (!races.containsKey(keyId)) return;
        player.getPersistentDataContainer().set(key, PersistentDataType.STRING, keyId);
        applyPassive(player);
    }

    /** Aplica os efeitos passivos da raça atual. */
    public void applyPassive(Player player) {
        JsonObject def = race(player);
        if (def == null) return;
        JsonArray passive = def.getAsJsonArray("passive");
        if (passive == null) return;
        Context context = new Context(player, player, new String[0], null, null);
        context.raceId = raceId(player);
        plugin.getRunner().run(passive, context);
    }
}
