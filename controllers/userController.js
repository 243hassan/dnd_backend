const db = require("../config/db"); // now db.query will work
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register User
exports.registerUser = async (req, res) => {
  try {
    const {
      name, email, phone, password, role,
      gender, profile_image, lat, lng,
      supported_people, needed_people
    } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `INSERT INTO users 
    (name,email,phone,password,role,gender,profile_image,lat,lng,supported_people,needed_people)
    VALUES (?,?,?,?,?,?,?,?,?,?,?)`;

    db.query(sql, [name,email,phone,hashedPassword,role,gender,profile_image,lat,lng,supported_people,needed_people], (err,result)=>{
      if(err) return res.status(500).json({error: err});
      res.status(201).json({message:"User registered successfully", userId: result.insertId});
    });
  } catch(err){
    res.status(500).json({error: err.message});
  }
};

// Login User
exports.loginUser = (req,res)=>{
  const {email,password,role} = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND role=?";
  db.query(sql,[email,role], async (err,results)=>{
    if(err) return res.status(500).json({error: err});
    if(results.length===0) return res.status(400).json({error:"User not found"});
    
    const user = results[0];
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch) return res.status(400).json({error:"Invalid credentials"});

    const token = jwt.sign({id:user.id,role:user.role}, process.env.JWT_SECRET, {expiresIn:process.env.JWT_EXPIRE});
    res.json({token,user:{id:user.id,name:user.name,email:user.email,role:user.role}});
  });
};
