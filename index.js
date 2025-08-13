
const { error } = require('console');
const express = require('express');
    const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true }));



    app.use(function(req,res,next){
        console.log("midlewere!!!!!!!!!!!!!!!!")
        next();
    });

       app.get("/usha", function( err ,req,next){
        // res.send("direct to contact ")
        return next(new error ("somthing weng wrong") );
    });

      app.use(function(req,res,next){
        console.log("midlewere  one !!!!!!!!!!!!!!")
        next();
    });


    app.get("/", function(req,res){
        res.send("usha ahiwar aj m khana nhi banaungi")

    });

   
    app.get("/about", function(req,res){
        res.send("direct office jungi ")
    });
     app.get("/profile", function(req,res){
        res.send("profile......... ")
    });
     app.get("/home", function(req,res){
        res.send("direct to home ")
    });
   

    app.use(function(err, req, res, next){
        console.error(err.stack);
        res.status(500).send('somthing broke!')
    })

    app.listen(9000);