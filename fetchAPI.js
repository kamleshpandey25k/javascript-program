const URL="https://catfact.ninja/fact";
let getData=async()=>{
          const response=await fetch(URL);
           let data= await response.json();
           console.log(data);
}
getData();