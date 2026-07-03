import propertyForSaleArr from './propertyForSaleArr.js'
import placeHolderPropertyObj from './placeHolderPropertyObj.js'

function getPropertyHtml(propertyArr = [placeHolderPropertyObj]){
    return propertyArr.map((property)=> {
        const { propertyLocation, priceGBP, roomsM2, comment, image } = property
        const totalRoomSizeM2 = roomsM2.reduce((total,current) =>
            total + current
        )
        return `
        <section class = "card">
         <img src="${image}">
         <div class = "card-right">
             <h2>${propertyLocation}</h2>
             <h3>$${priceGBP}</h3>
             <p>${comment}</p>
             <h3>${totalRoomSizeM2} m&sup2;</h3>
         </div>
        </section>`
    })
}

document.getElementById('container').innerHTML = getPropertyHtml(propertyForSaleArr)