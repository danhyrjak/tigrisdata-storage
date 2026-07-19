const xx = require("./packages/storage/dist/server.cjs");

(async () => {
    try{
        console.log("HELLO");
        const res = await xx.put("test", "test value", {
            allowOverwrite: false
        });
        console.log(res);
    }
    catch(err){
        console.error("ERROR");
        console.error(err);
    }
    finally{
        console.log("DONE");
    }
})();