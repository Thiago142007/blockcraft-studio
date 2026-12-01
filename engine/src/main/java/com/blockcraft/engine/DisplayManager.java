package com.blockcraft.engine;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import org.bukkit.Bukkit;
import org.bukkit.Color;
import org.bukkit.Location;
import org.bukkit.Material;
import org.bukkit.NamespacedKey;
import org.bukkit.entity.BlockDisplay;
import org.bukkit.entity.Display;
import org.bukkit.event.Listener;
import org.bukkit.entity.Player;
import org.bukkit.persistence.PersistentDataType;
import org.bukkit.plugin.Plugin;
import org.bukkit.util.Vector;
import org.joml.Quaternionf;
import org.joml.Vector3f;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/** Cria, edita e remove block displays; também lança projéteis. */
public final class DisplayManager implements Listener {

    private final BlockCraftEngine plugin;
    private final NamespacedKey key;
    private final Map<String, JsonObject> definitions = new LinkedHashMap<>();
    private final Map<String, JsonObject> projectiles = new LinkedHashMap<>();
    private final Map<String, BlockDisplay> active = new ConcurrentHashMap<>();

    public DisplayManager(BlockCraftEngine plugin) {
        this.plugin = plugin;
        this.key = new NamespacedKey((Plugin) plugin, "display_id");
    }

    public Map<String, JsonObject> getDefinitions() { return definitions; }
    public Map<String, JsonObject> getProjectiles() { return projectiles; }

    public void clearDefinitions() { definitions.clear(); projectiles.clear(); }

    public void clear() {
        for (BlockDisplay display : active.values()) {
            if (display.isValid()) display.remove();
        }
        active.clear();
    }

    public BlockDisplay create(String id, Location location) {
        JsonObject def = definitions.get(id);
        if (def == null || location == null) return null;
        Material material = Material.matchMaterial(def.has("material") ? def.get("material").getAsString() : "STONE");
        if (material == null) material = Material.STONE;
        final Material blockMaterial = material;

        BlockDisplay display = location.getWorld().spawn(location, BlockDisplay.class, entity -> {
            entity.setBlock(Bukkit.createBlockData(blockMaterial));
            Vector3f scale = readVector(def.getAsJsonArray("scale"), 0.3f);
            Quaternionf rotation = new Quaternionf().rotationY((float) Math.toRadians(readNumber(def, "yaw", 0)));
            entity.setTransformation(new org.bukkit.util.Transformation(
                    new Vector3f(0, 0, 0), rotation, scale, new Quaternionf()));
            entity.setInterpolationDuration(Math.max(0, readNumber(def, "interpolation", 3)));
            entity.setViewRange(Math.max(1, readNumber(def, "viewRange", 1)));
            entity.setBrightness(new Display.Brightness(
                    Math.max(0, Math.min(15, readNumber(def, "blockLight", 15))),
                    Math.max(0, Math.min(15, readNumber(def, "skyLight", 15)))));
            entity.setShadowStrength(Math.max(0, Math.min(1, readNumber(def, "shadow", 0.5f))));
            if (def.has("glow") && def.get("glow").getAsBoolean()) {
                entity.setGlowColorOverride(readColor(def.get("glowColor")));
            }
            entity.getPersistentDataContainer().set(key, PersistentDataType.STRING, id);
        });
        active.put(id, display);
        return display;
    }

    public void move(String id, Vector offset) {
        BlockDisplay display = active.get(id);
        if (display == null || !display.isValid() || offset == null) return;
        org.bukkit.util.Transformation transformation = display.getTransformation();
        Vector3f translation = transformation.getTranslation();
        translation.x += (float) offset.getX();
        translation.y += (float) offset.getY();
        translation.z += (float) offset.getZ();
        display.setTransformation(transformation);
    }

    public void rotate(String id, float degrees) {
        BlockDisplay display = active.get(id);
        if (display == null || !display.isValid()) return;
        org.bukkit.util.Transformation transformation = display.getTransformation();
        Quaternionf rotation = new Quaternionf().rotationY((float) Math.toRadians(degrees));
        transformation.getLeftRotation().set(rotation);
        display.setTransformation(transformation);
    }

    public void style(String id, JsonObject changes) {
        BlockDisplay display = active.get(id);
        if (display == null || !display.isValid() || changes == null) return;
        if (changes.has("viewRange")) display.setViewRange(Math.max(1, readNumber(changes, "viewRange", 1)));
        if (changes.has("shadow")) display.setShadowStrength(Math.max(0, Math.min(1, readNumber(changes, "shadow", 0.5f))));
        if (changes.has("interpolation")) display.setInterpolationDuration(Math.max(0, readNumber(changes, "interpolation", 3)));
        if (changes.has("glowColor")) display.setGlowColorOverride(readColor(changes.get("glowColor")));
        if (changes.has("blockLight") || changes.has("skyLight")) {
            display.setBrightness(new Display.Brightness(
                    Math.max(0, Math.min(15, readNumber(changes, "blockLight", 15))),
                    Math.max(0, Math.min(15, readNumber(changes, "skyLight", 15)))));
        }
    }

    public void remove(String id) {
        BlockDisplay display = active.remove(id);
        if (display != null && display.isValid()) display.remove();
    }

    public void launch(String projectileId, Player shooter) {
        JsonObject projectile = projectiles.get(projectileId);
        if (projectile == null || shooter == null) return;
        String displayId = projectile.has("display") ? projectile.get("display").getAsString() : projectileId;
        Location origin = shooter.getEyeLocation();
        BlockDisplay display = create(displayId, origin.clone().add(shooter.getLocation().getDirection().multiply(1.2)));
        if (display == null) return;

        float speed = readNumber(projectile, "speed", 1.2f);
        float gravity = readNumber(projectile, "gravity", -0.02f);
        int lifetime = Math.max(1, Math.min(400, readNumber(projectile, "lifetime", 100)));
        int damage = Math.max(0, Math.min(100, readNumber(projectile, "damage", 0)));
        JsonArray onHit = projectile.getAsJsonArray("onHit");

        ProjectileTask task = new ProjectileTask(plugin, this, displayId, onHit, shooter,
                shooter.getLocation().getDirection().normalize().multiply(speed), gravity, lifetime, damage);
        Bukkit.getScheduler().runTaskTimer((Plugin) plugin, task, 0L, 1L);
    }

    public Map<String, BlockDisplay> getActive() { return active; }

    public Location locationOf(String id) {
        BlockDisplay display = active.get(id);
        return display != null && display.isValid() ? display.getLocation() : null;
    }

    private int readNumber(JsonObject object, String key, int fallback) {
        JsonElement element = object.get(key);
        if (element == null || !element.isJsonPrimitive()) return fallback;
        try { return element.getAsInt(); } catch (NumberFormatException e) { return fallback; }
    }

    private float readNumber(JsonObject object, String key, float fallback) {
        JsonElement element = object.get(key);
        if (element == null || !element.isJsonPrimitive()) return fallback;
        try { return element.getAsFloat(); } catch (NumberFormatException e) { return fallback; }
    }

    private Vector3f readVector(JsonArray array, float fallback) {
        if (array == null || array.size() < 3) return new Vector3f(fallback, fallback, fallback);
        return new Vector3f(array.get(0).getAsFloat(), array.get(1).getAsFloat(), array.get(2).getAsFloat());
    }

    private Color readColor(JsonElement element) {
        if (element == null || !element.isJsonPrimitive()) return null;
        String value = element.getAsString();
        String[] parts = value.split(",");
        try {
            if (parts.length >= 3) return Color.fromRGB(Integer.parseInt(parts[0].trim()),
                    Integer.parseInt(parts[1].trim()), Integer.parseInt(parts[2].trim()));
            return Color.fromRGB(Integer.decode(value.trim()).intValue());
        } catch (Exception exception) {
            return null;
        }
    }
}
