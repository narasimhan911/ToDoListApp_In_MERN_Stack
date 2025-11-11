const userschem = require('./Todoschema')
const todoreg = ((req,res)=>{
    let toapp = new userschem({
        username: req.body.username,
        email:req.body.email,
        password:req.body.password
    })
    toapp.save()
    .then((result)=>{
        res.json({
            mes:"Account is register successfully",
            data:result
        })
    }).catch((error)=>{
        console.log(error);
    })
})

const loginController = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userschem.findOne({ email, password });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.status(200).json({
      message: "Login successful",
      user: user
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports={todoreg,loginController}