import { _decorator, Component, input, Input, instantiate, math, Node, Prefab, Vec3 } from 'cc';
import { GameManger } from './GameManger';
import { Enemy } from './Enemy';
const { ccclass, property } = _decorator;

@ccclass('EnenmyManger')
export class EnenmyManger extends Component {

    private static instance:EnenmyManger = null;
    public static getInstance():EnenmyManger{
        return this.instance;
    }

    @property(Prefab)
    EnemyPrefab0:Prefab = null;
    @property(Prefab)
    EnemyPrefab1:Prefab = null;
    @property(Prefab)
    EnemyPrefab2:Prefab = null;
    @property(Prefab)
    AwardPrefab0:Prefab = null;
    @property(Prefab)
    AwardPrefab1:Prefab = null;
    @property(Node)
    EnemyParent:Node = null;
    @property([Node])
    enemyArray:Node[]=[];

    doubleClickInterval:number =  0.2;
    lastClickTime:number = 0
    protected onLoad(): void {

        this.lastClickTime = 0;
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
    }

    onDestroy() {
        input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this);
    }
    
    start() {
        EnenmyManger.instance = this;
        this.enemyTime();
    }

    enemyTime(){//敌人生成，几秒生成一个敌人
        this.schedule(this.onEnemy0,0.5)
        this.schedule(this.onEnemy1,2.0)
        this.schedule(this.onEnemy2,10.0)
        this.schedule(this.onAward0,15.0)
        this.schedule(this.onAward1,25.0)
    }

    onEnemy0(){//敌人0
        const enemyNode = this.EnemySwap(this.EnemyPrefab0,0,400,900);//方法；
        this.enemyArray.push(enemyNode);
        // const randomX = math.randomRange(0, 400);  
        // const enemy0 = instantiate(this.EnemyPrefab0); 
        // this.EnemyParent.addChild(enemy0)  
        // let pos = new Vec3(randomX, 900,this.EnemyParent.z)
        // enemy0.setWorldPosition(pos); 
    }
    onEnemy1(){//敌人1
        const enemyNode = this.EnemySwap(this.EnemyPrefab1,20,400,900);
        this.enemyArray.push(enemyNode);
        // const randomX = math.randomRange(20, 400);
        // const enemy1 = instantiate(this.EnemyPrefab1);
        // this.EnemyParent.addChild(enemy1)
        // let pos = new Vec3(randomX, 900,this.EnemyParent.z)
        // enemy1.setWorldPosition(pos); 
    }
    onEnemy2(){//敌人2
        const enemyNode = this.EnemySwap(this.EnemyPrefab2,50,400,1000);
        this.enemyArray.push(enemyNode);
        // const randomX = math.randomRange(50, 400);
        // const enemy2 = instantiate(this.EnemyPrefab2);
        // this.EnemyParent.addChild(enemy2)
        // let pos = new Vec3(randomX, 1000,this.EnemyParent.z)
        // enemy2.setWorldPosition(pos); 
    }
    onAward0(){
        this.EnemySwap(this.AwardPrefab0,50,400,900);
    }
    onAward1(){
        this.EnemySwap(this.AwardPrefab1,50,400,900);
    }
    EnemySwap(enemyPrefab:Prefab,minX:number,maxX:number,Y:number):Node{//方法类函数
        const randomX = math.randomRange(minX, maxX);//在minX-maxX随机生成敌人
        const enemyNode = instantiate(enemyPrefab);// 调用预制体敌人
        this.EnemyParent.addChild(enemyNode)//把生成的预制体放入到这个节点下
        let pos = new Vec3(randomX, Y,0)
        enemyNode.setWorldPosition(pos); //设置敌人的生成位置
        return enemyNode;
    }

    onTouchEnd(event){
        let currentTime = Date.now()
        let timeDiff = (currentTime - this.lastClickTime) / 1000; // 转换为秒
        if (timeDiff < this.doubleClickInterval) {
            console.log("Detected a double click!");
            this.onDoubleClick(event);  
        }
        this.lastClickTime = currentTime;
    }
    onDoubleClick(event) {// 双击后执行的操作
        console.log("Double click action executed.");

        if(GameManger.getInstance().isHaveBomb()===false)return;
        GameManger.getInstance().useBomb();

        for(let e of this.enemyArray){
            const enemy = e.getComponent(Enemy);
            enemy.killNow(); 
        }

    }
    
    removeEnemy(n:Node){
        const index = this.enemyArray.indexOf(n);
        if(index!==-1){
            this.enemyArray.splice(index,1);
        }
    }

    
}


