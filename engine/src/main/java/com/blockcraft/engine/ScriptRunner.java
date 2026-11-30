package com.blockcraft.engine;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import net.kyori.adventure.text.Component;
import org.bukkit.Bukkit;
import org.bukkit.GameMode;
import org.bukkit.Location;
import org.bukkit.Material;
import org.bukkit.Sound;
import org.bukkit.World;
import org.bukkit.block.Block;
import org.bukkit.entity.Player;
import org.bukkit.enchantments.Enchantment;
import org.bukkit.event.Cancellable;
import org.bukkit.inventory.ItemStack;
import org.bukkit.potion.PotionEffect;
import org.bukkit.potion.PotionEffectType;

import java.util.Map;

/** Interpretador do AST gerado pelo BlockCraft Studio. */
public final class ScriptRunner {

    private final BlockCraftEngine plugin;

    public ScriptRunner(BlockCraftEngine plugin) {
        this.plugin = plugin;
    }

    public void run(JsonArray body, Context context) {
        if (body == null || !context.enterDepth()) return;
        try {
            execute(body, context);
        } finally {
            context.exitDepth();
        }
    }

    private void execute(JsonArray body, Context context) {
        for (JsonElement element : body) {
            if (!context.consumeOperation()) {
                plugin.getLogger().warning("Limite de operações atingido — execução interrompida.");
                break;
            }
            if (element != null && element.isJsonObject()) executeNode(element.getAsJsonObject(), context);
        }
    }

    @SuppressWarnings("deprecation")
    private void executeNode(JsonObject node, Context context) {
        String op = str(node, "op");

        switch (op) {
            case "send_message": {
                String message = context.replace(str(node, "text"));
                String target = str(node, "target");
                if ("all".equals(target)) Bukkit.broadcastMessage(message);
                else if ("console".equals(target)) Bukkit.getConsoleSender().sendMessage(message);
                else if (context.player != null) context.player.sendMessage(message);
                break;
            }
            case "give_item": {
                if (context.player == null) break;
                ItemStack stack = plugin.getItemManager().create(str(node, "item"));
                if (stack == null) break;
                stack.setAmount(Math.max(1, Math.min(64, num(node, "amount", 1))));
                Map<Integer, ItemStack> leftover = context.player.getInventory().addItem(stack);
                for (ItemStack item : leftover.values()) {
                    context.player.getWorld().dropItemNaturally(context.player.getLocation(), item);
                }
                break;
            }
            case "console_command": {
                String command = context.replace(str(node, "command"));
                if (!command.isEmpty()) Bukkit.dispatchCommand(Bukkit.getConsoleSender(), command);
                break;
            }
            case "play_sound": {
                if (context.player == null) break;
                try {
                    Sound sound = Sound.valueOf(str(node, "sound"));
                    float volume = (float) dbl(node, "volume", 1);
                    float pitch = (float) dbl(node, "pitch", 1);
                    context.player.playSound(context.player.getLocation(), sound, volume, pitch);
                } catch (IllegalArgumentException exception) {
                    plugin.getLogger().warning("Som inválido: " + str(node, "sound"));
                }
                break;
            }
            case "teleport": {
                if (context.player == null) break;
                Location origin = context.player.getLocation();
                Location target = origin.clone();
                target.setX(coordinate(str(node, "x"), origin.getX()));
                target.setY(coordinate(str(node, "y"), origin.getY()));
                target.setZ(coordinate(str(node, "z"), origin.getZ()));
                context.player.teleport(target);
                break;
            }
            case "heal":
                if (context.player != null) context.player.setHealth(context.player.getMaxHealth());
                break;
            case "feed":
                if (context.player != null) context.player.setFoodLevel(20);
                break;
            case "effect": {
                if (context.player == null) break;
                PotionEffectType type = PotionEffectType.getByName(str(node, "potion").toUpperCase());
                if (type == null) break;
                int duration = Math.max(1, num(node, "duration", 30)) * 20;
                int amplifier = Math.max(0, num(node, "amplifier", 0));
                context.player.addPotionEffect(new PotionEffect(type, duration, amplifier));
                break;
            }
            case "kick":
                if (context.player != null) context.player.kickPlayer(context.replace(str(node, "reason")));
                break;
            case "set_block": {
                if (context.player == null) break;
                World world = context.player.getWorld();
                Location origin = context.player.getLocation();
                int x = (int) coordinate(str(node, "x"), origin.getX());
                int y = (int) coordinate(str(node, "y"), origin.getY());
                int z = (int) coordinate(str(node, "z"), origin.getZ());
                Material material = Material.matchMaterial(str(node, "material"));
                if (material == null) break;
                Block block = world.getBlockAt(x, y, z);
                block.setType(material);
                break;
            }
            case "cancel_event":
                if (context.event instanceof Cancellable) ((Cancellable) context.event).setCancelled(true);
                break;
            case "give_xp":
                if (context.player != null) context.player.giveExp(num(node, "amount", 10));
                break;
            case "set_gamemode": {
                if (context.player == null) break;
                try {
                    context.player.setGameMode(GameMode.valueOf(str(node, "mode").toUpperCase()));
                } catch (IllegalArgumentException exception) {
                    plugin.getLogger().warning("Modo de jogo inválido: " + str(node, "mode"));
                }
                break;
            }
            case "clear_inventory":
                if (context.player != null) context.player.getInventory().clear();
                break;
            case "enchant_held": {
                if (context.player == null) break;
                ItemStack held = context.player.getInventory().getItemInMainHand();
                if (held.getType().isAir()) break;
                Enchantment enchantment = Enchantment.getByName(str(node, "enchant").toUpperCase());
                if (enchantment == null) break;
                held.addEnchantment(enchantment, Math.max(1, num(node, "level", 1)));
                break;
            }
            case "set_time": {
                if (context.player == null) break;
                long ticks;
                switch (str(node, "time").toLowerCase()) {
                    case "night": ticks = 13000; break;
                    case "sunset": ticks = 12000; break;
                    case "midnight": ticks = 18000; break;
                    default: ticks = 1000; break;
                }
                context.player.getWorld().setTime(ticks);
                break;
            }
            case "set_weather": {
                if (context.player == null) break;
                String weather = str(node, "weather").toLowerCase();
                if ("clear".equals(weather)) {
                    context.player.getWorld().setStorm(false);
                    context.player.getWorld().setThundering(false);
                } else {
                    context.player.getWorld().setStorm(true);
                    context.player.getWorld().setThundering("thunder".equals(weather));
                }
                break;
            }
            case "title": {
                if (context.player == null) break;
                String title = context.replace(str(node, "title"));
                String subtitle = context.replace(str(node, "subtitle"));
                int stay = Math.max(1, num(node, "stay", 3)) * 20;
                context.player.sendTitle(title, subtitle, 10, stay, 10);
                break;
            }
            case "actionbar":
                if (context.player != null) {
                    context.player.sendActionBar(Component.text(context.replace(str(node, "text"))));
                }
                break;
            case "if": {
                JsonObject condition = node.has("condition") && node.get("condition").isJsonObject()
                        ? node.getAsJsonObject("condition") : null;
                JsonArray branch = evaluate(condition, context) ? arr(node, "then") : arr(node, "else");
                run(branch, context);
                break;
            }
            case "repeat": {
                int count = Math.max(1, Math.min(20, num(node, "count", 3)));
                JsonArray body = arr(node, "body");
                for (int i = 0; i < count; i++) run(body, context);
                break;
            }
            default:
                plugin.getLogger().warning("Operação desconhecida no script: " + op);
                break;
        }
    }

    private boolean evaluate(JsonObject condition, Context context) {
        if (condition == null) return false;
        switch (str(condition, "type")) {
            case "arg_equals":
                return context.arg(num(condition, "index", 0))
                        .equalsIgnoreCase(context.replace(str(condition, "value")));
            case "has_permission": {
                String permission = context.replace(str(condition, "value"));
                return context.player != null && !permission.isEmpty() && context.player.hasPermission(permission);
            }
            case "is_op":
                return context.player != null && context.player.isOp();
            case "chance":
                return Math.random() < dbl(condition, "value", 0);
            case "player_name_equals":
                return context.player != null && context.player.getName()
                        .equalsIgnoreCase(context.replace(str(condition, "value")));
            case "has_item": {
                if (context.player == null) return false;
                String id = context.replace(str(condition, "value"));
                for (ItemStack stack : context.player.getInventory().getContents()) {
                    if (id.equals(plugin.getItemManager().idOf(stack))) return true;
                }
                return false;
            }
            case "gamemode_equals":
                return context.player != null && context.player.getGameMode().name()
                        .equalsIgnoreCase(str(condition, "value"));
            case "world_equals":
                return context.player != null && context.player.getWorld().getName()
                        .equalsIgnoreCase(context.replace(str(condition, "value")));
            default:
                return false;
        }
    }

    /** Aceita números absolutos e relativos (prefixo ~). */
    private double coordinate(String value, double current) {
        if (value == null || value.isEmpty()) return current;
        String raw = value.trim();
        if (raw.startsWith("~")) {
            String rest = raw.substring(1);
            if (rest.isEmpty()) return current;
            return current + parseDouble(rest, 0);
        }
        return parseDouble(raw, current);
    }

    private double parseDouble(String value, double fallback) {
        try { return Double.parseDouble(value); }
        catch (NumberFormatException exception) { return fallback; }
    }

    private String str(JsonObject object, String key) {
        JsonElement element = object.get(key);
        return element != null && !element.isJsonNull() ? element.getAsString() : "";
    }

    private JsonArray arr(JsonObject object, String key) {
        JsonElement element = object.get(key);
        return element != null && element.isJsonArray() ? element.getAsJsonArray() : new JsonArray();
    }

    private int num(JsonObject object, String key, int fallback) {
        JsonElement element = object.get(key);
        if (element == null || !element.isJsonPrimitive()) return fallback;
        try { return element.getAsInt(); }
        catch (NumberFormatException exception) { return fallback; }
    }

    private double dbl(JsonObject object, String key, double fallback) {
        JsonElement element = object.get(key);
        if (element == null || !element.isJsonPrimitive()) return fallback;
        try { return element.getAsDouble(); }
        catch (NumberFormatException exception) { return fallback; }
    }
}
