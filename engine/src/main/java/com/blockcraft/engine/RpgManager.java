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
    private final NamespacedKey stateKey;
    private final Map<String, JsonObject> races = new LinkedHashMap<>();

    public RpgManager(BlockCraftEngine plugin) {
        this.plugin = plugin;
        this.key = new NamespacedKey((Plugin) plugin, "race");
        this.stateKey = new NamespacedKey((Plugin) plugin, "states");
    }

    /** Valor persistente genérico por jogador. */
    public String state(Player player, String key) {
        if (player == null || key == null) return "";
        return decode(player).get(key.toLowerCase());
    }

    public void setState(Player player, String key, String value) {
        if (player == null || key == null) return;
        Map<String, String> data = decode(player);
        data.put(key.toLowerCase(), value == null ? "" : value);
        encode(player, data);
    }

    public double stateNumber(Player player, String key) {
        try { return Double.parseDouble(state(player, key)); }
        catch (NumberFormatException exception) { return 0; }
    }

    private Map<String, String> decode(Player player) {
        Map<String, String> result = new LinkedHashMap<>();
        if (!player.getPersistentDataContainer().has(stateKey, PersistentDataType.STRING)) return result;
        String raw = player.getPersistentDataContainer().get(stateKey, PersistentDataType.STRING);
        if (raw == null) return result;
        for (String part : raw.split(";")) {
            int at = part.indexOf(':');
            if (at < 1) continue;
            result.put(part.substring(0, at), part.substring(at + 1));
        }
        return result;
    }

    private void encode(Player player, Map<String, String> data) {
        StringBuilder builder = new StringBuilder();
        for (Map.Entry<String, String> entry : data.entrySet()) {
            if (builder.length() > 0) builder.append(';');
            builder.append(entry.getKey()).append(':').append(entry.getValue());
        }
        player.getPersistentDataContainer().set(stateKey, PersistentDataType.STRING, builder.toString());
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
