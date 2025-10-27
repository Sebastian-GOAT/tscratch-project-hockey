import { canvas, Engine } from 'tscratch';
import Collidable, { type CollidableOptions } from './Collidable.ts';
import Player from './Player.ts';

interface PuckOptions extends CollidableOptions {
    player: Player;
}

export default class Puck extends Collidable {

    public player: Player;

    public update() {

        const engine = Engine.init();

        // If touching player
        const overlap = this.radius + this.player.radius - Math.hypot(this.x - this.player.x, this.y - this.player.y);
        if (overlap >= 0) {
            
            // Calculate the new speed & direction
            const speed = Math.hypot(this.player.vX * this.collisionEnergyLoss, this.player.vY * this.collisionEnergyLoss);
            this.point(90 - engine.toDegrees(Math.atan2(this.player.y - this.y, this.player.x - this.x)));
            this.turn(180);
            const theta = this.dir;

            // Fix overlap
            this.move(overlap);

            // Update velocity vector
            this.vX += speed * engine.sin(theta);
            this.vY += speed * engine.cos(theta);

        }

        // If touching borders
        const halfW = canvas.width / 2;
        const halfH = canvas.height / 2;

        // X-axis
        const exceededX = Math.max(0, Math.abs(this.x) + this.radius - halfW);
        if (exceededX) {
            this.x -= Math.sign(this.x) * exceededX;
            this.vX *= -this.collisionEnergyLoss;
        }

        // Y-axis
        const exceededY = Math.max(0, Math.abs(this.y) + this.radius - halfH);
        if (exceededY) {
            this.y -= Math.sign(this.y) * exceededY;
            this.vY *= -this.collisionEnergyLoss;
        }

        // Apply gradual energy loss
        this.vX *= this.glidingEnergyLoss;
        this.vY *= this.glidingEnergyLoss;
        
        // Move
        this.changeX(this.vX);
        this.changeY(this.vY);
    }

    constructor(options: PuckOptions) {
        super(options);
        this.player = options.player;
    }
}