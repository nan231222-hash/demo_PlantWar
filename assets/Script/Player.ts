import { _decorator, Animation, AudioClip, AudioSource, Collider2D, Component, Contact2DType, ERaycast2DType, EventTouch, geometry, Input, input, instantiate, IPhysics2DContact, Label, math, Node, NodeEventType, PhysicsSystem2D, Prefab, Vec3 } from 'cc';
import { Award, RewardType } from './Award';
import { GameManger } from './GameManger';
import { AudioMgr } from './AudioMgr';
const { ccclass, property } = _decorator;

enum ShootType {
    Bullet1,
    Bullet2,
};


@ccclass('Player')
export class Player extends Component {

    @property(Prefab)
    BulletPrefab1:Prefab = null;
    @property(Prefab)
    BulletPrefab2:Prefab = null;

    @property(Node)
    BulletParent:Node = null;
    
    @property(Node)
    position1:Node = null; //子弹位置
    @property(Node)
    position2:Node = null;
    @property(Node)
    position3:Node = null;

    @property
    fireInterval1:number = 0.2; //发射间隔
    @property
    shootType: ShootType = ShootType.Bullet1

    @property
    hp:number = 1;
    
    private collider:Collider2D = null;

    @property(Animation)
    Animation:Animation = null

    @property(Label)
    public lifeNumber:Label = null //玩家生命值
    @property(Label)
    public Score:Label = null //得分；

    @property(AudioClip)
    bulletAudio:AudioClip = null;

    @property(AudioClip)
    twoshootAudio:AudioClip = null;

    private canControl:boolean = true; 
    private isDie:boolean = false; 


    protected onLoad(): void {
        input.on(Input.EventType.TOUCH_MOVE,this.onTouchMove,this)
        this.collider = this.getComponent(Collider2D);
        if (this.collider) {
            this.collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);     
        }
    }
    onDestroy () {
        input.off(Input.EventType.TOUCH_MOVE,this.onTouchMove,this)
    }

    
    onTouchMove(event: EventTouch){
        if(this.canControl == false)return;

        const p =this.node.position;
        const targetPosition = new Vec3(p.x + event.getDeltaX(),p.y + event.getDeltaY(),p.z)

        if(targetPosition.x<-230){
            targetPosition.x = -230
        }
        if(targetPosition.x>230){
            targetPosition.x = 230;
        }
        if(targetPosition.y<-380){
            targetPosition.y = -380;
        }
        if(targetPosition.y>380){
            targetPosition.y = 380;
        }

        this.node.setPosition(targetPosition)
       
    }

    protected start(): void {
        this.initialization();
        if(this.hp<=0) return;
        this.startfire();
        this.Animation.play('Player_Idle')
        
        
    }
    protected update(dt: number): void {
      
    }

    onBeginContact (selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact | null) {
        // console.log("玩家被碰到了");
        const reward = otherCollider.getComponent(Award);
        if(reward){
            switch(reward.rewardType){
                case RewardType.Award0:
                    this.transitionToTwoShoot();
                    break;
                case RewardType.Award1:
                    GameManger.getInstance().Addboom();
                    break;
            }
        }else{
            this.onContactToEnemy();//碰到敌人时触发
        }
        // this.node.destroy();
    }

    transitionToTwoShoot(){
        this.shootType = ShootType.Bullet2;
        AudioMgr.inst.playOneShot(this.twoshootAudio,0.3)
        this.scheduleOnce(function(){
                this.shootType = ShootType.Bullet1;
            },5.0)
    }

    onContactToReward(){
        
    }

    onContactToEnemy(){
        if(this.hp<=0)return;
        this.hp-=1;
        
        // GameManger.getInstance().Eddlife();
        this.lifeNumber.string = String(this.hp);
        if(this.hp>0){
            this.collider.enabled = false;
            this.Animation.play('Player_Injury')
            this.scheduleOnce(function(){
                this.collider.enabled = true;
            },2.0)
        }else{
            this.collider.enabled = false;
            this.Animation.play('Player_Die');
            this.scheduleOnce(()=>{
                GameManger.getInstance().GameOver();
            },0.4)
            this.scheduleOnce(function(){
                this.node.destroy()
            },1)
            
            
        }
    }

    initialization(){//初始游戏状态
        this.lifeNumber.string = String(this.hp);//初始生命值
        this.Score.string = String(0);//初始分数
    }


    startfire(){
        this.schedule(this.fire,this.fireInterval1)
    }

    fire(){
    switch(this.shootType){
        case ShootType.Bullet1:
            this.fire1();
            break;
        case ShootType.Bullet2:
            this.fire2();
            break;
    }
   
    }
    fire1(){
        const bullet1 = instantiate(this.BulletPrefab1);
        
        this.BulletParent.addChild(bullet1)
        bullet1.setWorldPosition(this.position1.worldPosition)
        AudioMgr.inst.playOneShot(this.bulletAudio,0.1);
    }
    fire2(){
        const bullet1 = instantiate(this.BulletPrefab2);
        const bullet2 = instantiate(this.BulletPrefab2);
        this.BulletParent.addChild(bullet1)
        this.BulletParent.addChild(bullet2)
        bullet1.setWorldPosition(this.position2.worldPosition)
        bullet2.setWorldPosition(this.position3.worldPosition)
        AudioMgr.inst.playOneShot(this.bulletAudio,0.1);
    }

    disableControl(){
        this.canControl = false;
    }

    enableControl(){
        this.canControl = true;
    }

    isDiePlayer(){
        this.isDie = true;
    }


}


