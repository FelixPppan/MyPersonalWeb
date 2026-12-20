window.renderAbout = function () {
    document.getElementById("content").innerHTML = `
    <div class="card">
      <h1>关于我 | About</h1>
      <div class="bilingual-block">
        <p class="lang-zh">我是潘国玺，在 KTH 瑞典皇家理工学院攻读交互媒体技术硕士，专注于游戏交互设计与玩家体验。</p>
        <p class="lang-en">I’m Guoxi Pan, a master’s student in Interactive Media Technology at KTH Royal Institute of Technology. I focus on game interaction design and player experience.</p>
      </div>
      <div class="bilingual-block">
        <p class="lang-zh">分析一段交互时，我会先看玩家做了什么、游戏给了什么反馈，再找出玩家可能困惑的地方。在 KTH，我通过作品评析和用户研究练习这种分析，也用 Unity、Godot 和前端技术把想法做成可玩的原型，和不同分工的队友一起测试、调整。</p>
        <p class="lang-en">When I review an interaction, I look at what the player did and how the game responded to understand where confusion might arise. At KTH, I practice this through design critiques and user research. I also use Unity, Godot and web technologies to build playable prototypes and refine them with teammates across disciplines.</p>
      </div>
    </div>

    <div class="card">
      <h2>玩游戏时的交互观察 | Game UX Notes</h2>
      <h3>上古卷轴 V：天际 | Skyrim</h3>
      <div class="bilingual-block">
        <p class="lang-zh">玩了约 2,000 小时，我最喜欢的还是在去做一件事的路上发现另一件事。即使我不主动搭话，城里的人也会去工作、回家、在街上闲聊。有时一次偶遇就把任务带到了我面前，让我觉得自己走进了一个一直在运转的世界。</p>
        <p class="lang-en">After about 2,000 hours, my favorite part is still finding a new goal on the way to another one. People go to work, head home and chat in the streets even when I leave them alone. Sometimes a chance encounter brings a quest to me. It feels like the world was already going about its day when I arrived.</p>
      </div>
      <h3>荒野乱斗 | Brawl Stars</h3>
      <div class="bilingual-block">
        <p class="lang-zh">近身时，我用右拇指轻点就能快攻，远距离时又能拖动预瞄。同一个攻击区照顾了两种节奏，手指不用换位置。</p>
        <p class="lang-en">Up close, I tap with my right thumb to fire immediately. At a distance, I drag to lead a moving target. Both actions start in the same spot, so I can switch between speed and precision without reaching for another button.</p>
      </div>
      <div class="bilingual-block">
        <p class="lang-zh">排位选人时，我遇到过只有 10 秒的倒计时。以前要在三行头像里左右翻几屏才能比较人选。改版后头像缩小了，名字也从列表里移除了，一屏能看到七行，还能按定位筛选。即使没想好选谁，我也能很快缩小范围。</p>
        <p class="lang-en">I’ve had just ten seconds to pick a brawler in ranked matches. I used to scroll back and forth through three rows of portraits to compare options. Smaller portraits and the removal of names now make room for seven rows. With class filters, I can quickly narrow the field even when I have no pick in mind.</p>
      </div>
      <h3>绝地潜兵 2 | Helldivers 2</h3>
      <div class="bilingual-block">
        <p class="lang-zh">玩了约 40 小时，我很喜欢在敌人步步紧逼时呼叫支援火力的那一刻。但作为新手，我常常找不到当下最需要的信息。驾驶时打开的小地图在开火后仍挡着视野，地上每把武器都有标记，重要目标反而难找。阵亡后，我有时也看不出自己是怎么死的。</p>
        <p class="lang-en">About 40 hours in, I love calling down support fire just as the enemy closes in. As a newcomer, though, I often struggle to find the information I need. The minimap stays open when I fire while driving, and markers for every dropped weapon make key targets harder to spot. After a death, I sometimes still can’t tell what killed me.</p>
      </div>
    </div>
  `;
};
