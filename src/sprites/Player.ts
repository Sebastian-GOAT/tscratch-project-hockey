import { Engine } from 'tscratch';
import Collidable, { type CollidableOptions } from './Collidable.ts';

export default class Player extends Collidable {

    public update() {
        const { mouseX, mouseY } = Engine.init();

        // Update velocity vector for calculations
        this.vX = mouseX - this.x;
        this.vY = mouseY - this.y;

        // Go to mouse pointer
        this.goTo(mouseX, mouseY);
    }

    constructor(options?: CollidableOptions) {
        super(options);
    }
}