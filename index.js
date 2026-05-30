export const version = "1.0.0";
let db;

export const commands = {
    roulette: async (client, event, args) => {
        const chatId = event.message.chatId;
        let userId = event.message.senderId;
        let username = "Пользователь";
        try {
            const sender = await event.message.getSender();
            username = sender.firstName || sender.username || "Пользователь";
        } catch(e) {}
        
        if (db.gameBans && db.gameBans[userId] && db.gameBans[userId] > Date.now()) {
            const remaining = Math.floor((db.gameBans[userId] - Date.now()) / 1000 / 60);
            await client.sendMessage(chatId, { message: "⏳ Ты еще в игре! Осталось " + remaining + " минут" });
            return;
        }
        
        const result = Math.random() < 0.5 ? "🔫" : "💀";
        if (result === "💀") {
            await client.sendMessage(chatId, { message: "🔫 *РУЛЕТКА*\n\n💀 Ты проиграл! " + username + " выбывает на 10 минут!" });
            if (!db.gameBans) db.gameBans = {};
            db.gameBans[userId] = Date.now() + 10 * 60 * 1000;
            const fs = await import("fs");
            fs.writeFileSync("database.json", JSON.stringify(db, null, 2));
        } else {
            const prizes = ["🎁 Бонус 1000 очков", "🍺 Бесплатное пиво", "🎫 Билет в кино", "💎 Алмаз"];
            const prize = prizes[Math.floor(Math.random() * prizes.length)];
            await client.sendMessage(chatId, { message: "🎲 *РУЛЕТКА*\n\n🔫 Тебе повезло!\n🏆 Приз: " + prize + "!" });
        }
    },
    
    coin: async (client, event, args) => {
        const side = Math.random() < 0.5 ? "🦅 ОРЁЛ" : "🪙 РЕШКА";
        await client.sendMessage(event.message.chatId, { message: side });
    },
    
    joke: async (client, event, args) => {
        const jokes = [
            "Почему программисты путают Хэллоуин и Рождество? 31 Oct = 25 Dec!",
            "Сколько программистов нужно чтобы заменить лампочку? Ни одного, это hardware проблема!",
            "Java и JavaScript — это как машина и коврик для мыши."
        ];
        const joke = jokes[Math.floor(Math.random() * jokes.length)];
        await client.sendMessage(event.message.chatId, { message: "😂 *ШУТКА*\n\n" + joke });
    },
    
    balance: async (client, event, args) => {
        let userId = event.message.senderId;
        let username = "Пользователь";
        try {
            const sender = await event.message.getSender();
            username = sender.firstName || "Пользователь";
        } catch(e) {}
        if (!db.points) db.points = {};
        if (!db.points[userId]) db.points[userId] = 0;
        await client.sendMessage(event.message.chatId, { message: "💰 *Баланс " + username + "*\n💵 Очки: " + db.points[userId] });
    }
};

export const onLoad = async (client, database) => {
    db = database;
    if (!db.gameBans) db.gameBans = {};
    if (!db.points) db.points = {};
    console.log("🎮 Game Plugin загружен!");
};
