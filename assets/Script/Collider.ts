import { _decorator, Component, EPhysics2DDrawFlags, Node, PhysicsSystem2D, Prefab } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Collider')
export class Coll extends Component {

    @property 
    isDebug: boolean = true;//在cocos中可以选择是否打开此功能。
    @property(Node)
    playerBody:Node = null;
    @property(Prefab)
    bullet1:Prefab = null;
    @property(Prefab)
    bullet2:Prefab = null;
    @property(Prefab)
    enemy0:Prefab = null;
    @property(Prefab)
    enemy1:Prefab = null;
    @property(Prefab)
    enemy2:Prefab = null;
    @property(Prefab)
    award0:Prefab = null;
    @property(Prefab)
    award1:Prefab = null;
    


    start() {
        this.howDebug();
        PhysicsSystem2D.instance.enable = true;
    }

    update(deltaTime: number) {
        
    }
    howDebug(){//显示碰撞。
        if(this.isDebug){
            PhysicsSystem2D.instance.debugDrawFlags = 
                EPhysics2DDrawFlags.Aabb |
                EPhysics2DDrawFlags.Pair |
                EPhysics2DDrawFlags.CenterOfMass |
                EPhysics2DDrawFlags.Joint |
                EPhysics2DDrawFlags.Shape;
        }else{
            PhysicsSystem2D.instance.debugDrawFlags =
                EPhysics2DDrawFlags.None;
        }
    }
    collisionHandler(){
        
    }
}


