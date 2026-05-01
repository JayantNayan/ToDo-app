let datas = []
let formData = document.querySelector('#toDoFiled')
formData.addEventListener('submit', (e)=>{
    e.preventDefault()
    let inputText = document.querySelector('#toDoInput').value
    let inputDate = document.querySelector('#toDoDate').value
    console.log(inputText)
    console.log(inputDate)

    let data = {
        text : inputText,
        date : inputDate

    }
    datas.push(data)
    showData()







})


function showData(){
    let dataContent = document.querySelector('.toDoFiled')
    dataContent.innerHTML = ""
    datas.forEach((data,index)=> {
        let div = document.createElement('div')
        div.innerHTML = 
        `<div class="container text-center">
          <div class="row">
            
            <div class="col">${data.text}</div>
            <div class="col">${data.date}</div>
             <div class="col"><button type="button" class="btn btn-danger btndel">X</button></div>

            
          </div>
        </div> `

        let deleteBtn = div.querySelector('.btndel')
        deleteBtn.addEventListener('click', ()=>{
            div.remove()
            datas.splice(index,1)
            showData()

        })

        dataContent.appendChild(div)

    })
   



}