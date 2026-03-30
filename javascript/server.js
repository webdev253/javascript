let users = [
    {id: 1,name:"Ali", email:"ali@example.com"},
    {id: 2,name:"vali", email:"vali@example.com"},
    {id: 3,name:"ass", email:"asss@example.com"}

];
  app.get("/users", (req,res) => {
    console.log(req.query.name);

    const roleFilter = req.query.rule;

    let result = users;
    
    if (roleFilter){
        result = users.find((u) => u.role === roleFilter);

    }
    res.status(200).json({
        
    })

  })