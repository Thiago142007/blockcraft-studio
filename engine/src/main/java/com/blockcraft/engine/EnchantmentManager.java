package com.blockcraft.engine;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import org.bukkit.Material;
import org.bukkit.NamespacedKey;
import org.bukkit.inventory.ItemStack;
import org.bukkit.inventory.meta.ItemMeta;
import org.bukkit.persistence.PersistentDataType;
import org.bukkit.plugin.Plugin;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Encantamentos personalizados guardados no PDC do item. */
public final class EnchantmentManager {

    private static final String[] TOOL_TYPES = {"AXE", "PICKAXE", "SHOVEL", "HOE", "SWORD"};

    private final BlockCraftEngine plugin;
    private final NamespacedKey key;

    public EnchantmentManager(BlockCraftEngine plugin) {
        this.plugin = plugin;
        this.key = new NamespacedKey((Plugin) plugin, "custom_enchants");
    }

    public JsonObject definition(String id) { return plugin.getEnchantDef(id); }

    public boolean apply(ItemStack item, String id, int level) {
        if (item == null || item.getType().isAir()) return false;
        JsonObject definition = definition(id);
        if (definition == null) return false;
        int max = definition.has("maxLevel") ? Math.max(1, definition.get("maxLevel").getAsInt()) : 1;
        int applied = Math.max(1, Math.min(max, level));
        ItemMeta meta = item.getItemMeta();
        if (meta == null) return false;

        Map<String, Integer> levels = levels(item);
        if (definition.has("apply") && "item".equals(definition.get("apply").getAsString())) {
            String target = definition.has("target") ? definition.get("target").getAsString() : "";
            if (!target.isEmpty() && !matches(target, item)) return false;
        }
        levels.put(id.toLowerCase(), applied);

        StringBuilder encoded = new StringBuilder();
        for (Map.Entry<String, Integer> entry : levels.entrySet()) {
            if (encoded.length() > 0) encoded.append(',');
            encoded.append(entry.getKey()).append(':').append(entry.getValue());
        }
        meta.getPersistentDataContainer().set(key, PersistentDataType.STRING, encoded.toString());

        String name = (definition.has("name") ? definition.get("name").getAsString() : id).replace('&', '§');
        String prefix = name + " ";
        List<String> lore = meta.hasLore() && meta.getLore() != null ? new ArrayList<>(meta.getLore()) : new ArrayList<>();
        lore.removeIf(line -> line != null && line.startsWith(prefix));
        lore.add(prefix + roman(applied));
        meta.setLore(lore);
        item.setItemMeta(meta);
        return true;
    }

    public int level(ItemStack item, String id) {
        if (id == null) return 0;
        Integer value = levels(item).get(id.toLowerCase());
        return value == null ? 0 : value;
    }

    public boolean has(ItemStack item, String id, int level) {
        return level(item, id) >= Math.max(1, level);
    }

    public Map<String, Integer> levels(ItemStack item) {
        Map<String, Integer> result = new LinkedHashMap<>();
        if (item == null || !item.hasItemMeta()) return result;
        ItemMeta meta = item.getItemMeta();
        if (meta == null || !meta.getPersistentDataContainer().has(key, PersistentDataType.STRING)) return result;
        String encoded = meta.getPersistentDataContainer().get(key, PersistentDataType.STRING);
        if (encoded == null) return result;
        for (String part : encoded.split(",")) {
            String[] pair = part.trim().split(":");
            if (pair.length < 2) continue;
            try { result.put(pair[0], Integer.parseInt(pair[1])); }
            catch (NumberFormatException ignored) { /* ignore */ }
        }
        return result;
    }

    public List<JsonArray> abilities(ItemStack item, String trigger) {
        List<JsonArray> result = new ArrayList<>();
        if (item == null) return result;
        for (String id : levels(item).keySet()) {
            JsonObject definition = definition(id);
            if (definition == null) continue;
            JsonArray abilities = definition.getAsJsonArray("abilities");
            if (abilities == null) continue;
            for (JsonElement element : abilities) {
                if (!element.isJsonObject()) continue;
                JsonObject ability = element.getAsJsonObject();
                String type = ability.has("trigger") ? ability.get("trigger").getAsString() : "";
                if (!type.equals(trigger) || !ability.has("body") || !ability.get("body").isJsonArray()) continue;
                result.add(ability.getAsJsonArray("body"));
            }
        }
        return result;
    }

    public boolean matches(String target, ItemStack item) {
        if (item == null || target == null || target.trim().isEmpty()) return true;
        String value = target.trim().toUpperCase();
        for (String tool : TOOL_TYPES) {
            if (value.equals(tool)) return item.getType().name().endsWith("_" + tool);
        }
        String id = plugin.getItemManager().idOf(item);
        if (id != null && id.equalsIgnoreCase(target)) return true;
        if (item.getType().name().equalsIgnoreCase(target)) return true;
        Material material = Material.matchMaterial(value);
        return material != null && item.getType() == material;
    }

    private String roman(int value) {
        switch (Math.max(1, Math.min(10, value))) {
            case 1: return "I";
            case 2: return "II";
            case 3: return "III";
            case 4: return "IV";
            case 5: return "V";
            case 6: return "VI";
            case 7: return "VII";
            case 8: return "VIII";
            case 9: return "IX";
            default: return "X";
        }
    }
}
