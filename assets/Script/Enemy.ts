import { _decorator, Animation, AudioClip, CCInteger, Collider2D, Component, Contact2DType, IPhysics2DContact, Node, tween, Vec3 } from 'cc';
import { GameManger } from './GameManger';
import { EnenmyManger } from './EnenmyManger';
import { AudioMgr } from './AudioMgr';
const { ccclass, property } = _decorator;

export enum EnemyType {
    TYPE1 = 200,  // 敌机1：加200分
    TYPE2 = 400,  // 敌机2：加400分
    TYPE3 = 600   // 敌机3：加600分
}


@ccclass('Enemy')
export class Enemy extends Component {

    
    @property
    Distant = 1000;
    @property
    time = 1
    @property(Animation)
    Animation:Animation = null
    @property
    hp:number = 1;
    @property({
        type: CCInteger,
        displayName: '敌机类型（对应分数）'
    })
    enemyType: number = EnemyType.TYPE1;

    @property(AudioClip)
    enemydownAudio:AudioClip = null;

    private collider:Collider2D = null;

    protected onLoad(): void {
        this.collider = this.getComponent(Collider2D);  
        if (this.collider) {
            this.collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
            
        }
    }

    protected onDestroy(): void {
        if (this.collider){
            this.collider.off(Contact2DType.BEGIN_CONTACT,this.onBeginContact,this)
        }
        EnenmyManger.getInstance().removeEnemy(this.node)
    }

    start() {
        this.fly();
    }

    onBeginContact (selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact | null) {
        if(this.hp<=0)return;
        this.hp-=1
        
        if(this.hp>0){
            this.Animation.play('Enemy1_Hit')
            this.Animation.play('Enemy2_Hit')
        }else{
            this.dead();
        }
        // if(this.hp<=0){
        //     this.Animation.play();

        //     this.disableCollider();
        //     this.scheduleOnce(function(){
        //         this.node.destroy();
        //     },1.0)

            
        // }
        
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

    isDead:boolean = false;

    dead(){
        AudioMgr.inst.playOneShot(this.enemydownAudio,0.2)
        if(this.isDead)return
        GameManger.getInstance().AddSore(this.enemyType);
        // EnenmyManger.getInstance().removeEnemy(this.node);
        this.disableCollider();
        this.Animation.play();
        this.scheduleOnce(function(){
            this.node.destroy();
        },1.0)
        this.isDead = true
    }
    killNow(){
        if(this.hp<=0)return;
        this.hp = 0;
        this.dead();
    }

}


