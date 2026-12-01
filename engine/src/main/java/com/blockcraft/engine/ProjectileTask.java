package com.blockcraft.engine;

import com.google.gson.JsonArray;
import org.bukkit.Location;
import org.bukkit.entity.Damageable;
import org.bukkit.entity.Entity;
import org.bukkit.entity.Player;
import org.bukkit.scheduler.BukkitRunnable;
import org.bukkit.util.Vector;

import java.util.HashSet;
import java.util.Set;

/** Movimenta um projétil de block display e aplica o impacto. */
public final class ProjectileTask extends BukkitRunnable {

    private final BlockCraftEngine plugin;
    private final DisplayManager manager;
    private final String displayId;
    private final JsonArray onHit;
    private final Player shooter;
    private final Vector velocity;
    private final float gravity;
    private final int damage;
    private final Set<java.util.UUID> ignored = new HashSet<>();
    private int remaining;

    public ProjectileTask(BlockCraftEngine plugin, DisplayManager manager, String displayId,
                          JsonArray onHit, Player shooter, Vector velocity, float gravity,
                          int lifetime, int damage) {
        this.plugin = plugin;
        this.manager = manager;
        this.displayId = displayId;
        this.onHit = onHit;
        this.shooter = shooter;
        this.velocity = velocity;
        this.gravity = gravity;
        this.damage = damage;
        this.remaining = lifetime;
        this.ignored.add(shooter.getUniqueId());
    }

    @Override
    public void run() {
        if (remaining-- <= 0) { remove(); return; }
        manager.move(displayId, velocity);
        velocity.setY(velocity.getY() + gravity);

        Location location = manager.locationOf(displayId);
        if (location == null) { cancel(); return; }

        if (!location.getBlock().getType().isAir() && location.getBlock().getType().isSolid()) {
            impact(null);
            return;
        }
        for (Entity entity : location.getWorld().getNearbyEntities(location, 0.7, 0.7, 0.7)) {
            if (ignored.contains(entity.getUniqueId())) continue;
            if (damage > 0 && entity instanceof Damageable) {
                ((Damageable) entity).damage(damage, shooter);
            }
            impact(entity);
            return;
        }
    }

    private void impact(Entity target) {
        if (onHit != null) {
            Context context = new Context(shooter, shooter, new String[0], null, null);
            context.raceId = plugin.getRpgManager().raceId(shooter);
            plugin.getRunner().run(onHit, context);
        }
        remove();
    }

    private void remove() {
        manager.remove(displayId);
        cancel();
    }
}
