//multiline strings -->(backtick `)
// let desc = `Vignan's Lara Institute of Technology & Science, was 
//   established with the aim of providing quality technical education
//    on par with international standards at Vadlamudi, Guntur District in the year 2007.
//     It is approved by All India Council for Technical Education, New Delhi and affiliated to Jawaharlal
//      Nehru Technological University Kakinada, Kakinada. The college is located in the green, transgenic and
//       rural sylvan environs of Vadlamudi, on the Guntur-Tenali highway, about 14 km from Guntur and 11 km from
//        Tenali. The college is a virtual haven of rural quiet and idyllic beauty spread over a large area. 
//        The splendid avenue and sprawling playgrounds and the verdure in and around the campus make it one of 
//        the most preferred choices for the aspirants of Engineering studies. The college has well qualified 
//        young and experienced Ph.Ds and M.Tech staff supported by Technical Staff.`;
//        console.log(desc);


//string interpolation
// let f_name = "naziya";
// let l_name = "shaik";
// console.log(`${f_name} ${l_name}`);


//array destructing
// let arr = ["Realme","Lg","vivo"];
// console.log(...arr);//spread
// let [brand1,brand2,brand3] = arr;
// console.log(brand1,brand2,brand3);


//object destructing
const movie_info = {
    m_name : "Akhanda",
    hero : "Balayya",
    heroine : "samyukta",
    director : "boyapati"
};
let {m_name,hero,heroine,director} = movie_info;
console.log(m_name,hero,heroine,director);



