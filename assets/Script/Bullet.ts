import { _decorator, Collider2D, Component, Contact2DType, ERaycast2DType, instantiate, IPhysics2DContact, ITriggerEvent, Node, PhysicsGroup, PhysicsGroup2D, PhysicsSystem2D, Prefab, tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Bullet')
export class Bullet extends Component {
    // protected onLoad(): void {
    //     let collider = this.getComponent(Collider2D);
    //         if (collider) {
    //             collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
                    
    //         }
    // }
    // start() {
    //     this.fly();
    // }

    // onBeginContact (selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact | null) {
    //     this.node.destroy();
    // }

   

    // fly(){
    //     const startposition = this.node.position.clone();
    //     const endposition = new Vec3(startposition.x,440, startposition.z)

        

    //     tween(this.node)
    //         .to(1.0, { position: endposition })
    //         .call(() => {
    //             this.node.destroy();
    //         })
    //         .start();
    // }

    @property
    speed:number = 500 
    @property
    destroyY: number = 800;
    
    private lastPos = new Vec3();

    

    start () {
        this.lastPos.set(this.node.worldPosition);
        this.fly();
        
    }

    update () {
        const curPos = this.node.worldPosition;
        if (curPos.y >= this.destroyY) {
            this.node.destroy();
            return;
        }
        const ENEMY_GROUP = 2;

        const hits = PhysicsSystem2D.instance.raycast(
            this.lastPos,
            curPos,
            ERaycast2DType.All,
            1 << ENEMY_GROUP
            )        

            if (hits.length > 0) {
                const enemy = hits[0].collider.node;
                enemy.emit('hit');
                this.node.destroy();
                return;
            }

        this.lastPos.set(curPos);

    }
    fly(){
        const startposition = this.node.position.clone();
        const endposition = new Vec3(startposition.x,startposition.y+this.speed, startposition.z)

        

        tween(this.node)
            .to(1.0, { position: endposition })
            .call(() => {
                this.node.destroy();
            })
            .start();

        
    }

    
}


