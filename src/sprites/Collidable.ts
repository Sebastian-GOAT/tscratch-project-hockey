import { Oval, type OvalOptions } from 'tscratch';

export interface CollidableOptions extends OvalOptions {
    vX?: number;
    vY?: number;
    glidingEnergyLoss?: number;
    collisionEnergyLoss?: number;
    radius?: number;
    color?: string;
}

export default abstract class Collidable extends Oval {

    public vX: number;
    public vY: number;
    public glidingEnergyLoss: number;
    public collisionEnergyLoss: number;
    public radius: number;
    public color: string;

    public abstract update(): void;

    constructor(options?: CollidableOptions) {
        super(options);
        this.vX = options?.vX ?? 0;
        this.vY = options?.vY ?? 0;
        this.glidingEnergyLoss = options?.glidingEnergyLoss ?? 0.95;
        this.collisionEnergyLoss = options?.collisionEnergyLoss ?? 0.3;
        this.radius = options?.radius ?? 10;
        this.radA = options?.radA ?? this.radius;
        this.radB = options?.radB ?? this.radius;
        this.color = options?.color ?? 'black';
    }
}