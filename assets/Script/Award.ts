import { _decorator, Animation, Collider2D, Component, Contact2DType, Node, Prefab, tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;


export enum RewardType {
    Award0,//切换子弹
    Award1,//炸弹
};
@ccclass('Award')
export class Award extends Component {
    @property
    Distant = 1000;
    @property
    time = 1
    @property(Animation)
    Animation:Animation = null
    @property
    hp:number = 1;

    @property
    rewardType: RewardType = RewardType.Award0;

    private collider:Collider2D = null;
   
    protected onLoad(): void {
        this.collider = this.getComponent(Collider2D);  
        if (this.collider) {
            this.collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
               
        }
    }


    start() {
        this.fly();
    }
    
    onBeginContact(){
        if(this.hp<=0)return;
        this.hp-=1
        if(this.hp<=0){
            // this.disableCollider();
            // this.node.destroy();
            this.scheduleOnce(function(){
                this.disableCollider();
                this.node.destroy();
            },0.01)
        }
    }

    disableCollider () {//
        if (this.collider) {
            this.collider.enabled = false;
        }
    }

    fly(){
        const startposition = this.node.position;
        const endposition = new Vec3(startposition.x, startposition.y-this.Distant, startposition.z)
        
        tween(this.node)
            .to(this.time, { position: endposition })
            .call(() => {
                this.node.destroy();
            })
            .start();
    }

}


