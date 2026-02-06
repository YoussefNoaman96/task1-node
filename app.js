const fs = require('fs');

const yargs = require("yargs");     
yargs.command({
    command : "delete",
    describe : "to delete an item",
    builder : {
        id : {
            describe : "the id of the item",
            demandOption : true,
            type : "number"
        },
    },
    handler : () => {
        console.log("item deleted");
    }
})

console.log(yargs.argv);