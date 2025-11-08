const inp = document.querySelector('#qrInput');
const genBtn = document.querySelector('#generateBtn');
const qrPopup = document.querySelector('#qrPopup');
const qrImg = document.querySelector('#qrImg');
const downloadBtn = document.querySelector('#downloadBtn');
const closeBtn = document.querySelector('#closeBtn');
const mainContainer = document.querySelector('#mainContainer');

const url = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="  // Use API to generate QR code
genBtn.addEventListener('click', () => {
    if(!inp.value){
        alert("Please enter some text or URL");  // If input is empty

    }else{
    const imgUrl = url +  inp.value; // Generating QR code URL
    qrImg.setAttribute('src', imgUrl); // Setting QR code image src to generated URL
    mainContainer.classList.add('blur'); // Adding blur effect to main container
    setTimeout(() => {
        qrPopup.classList.add('show'); // Showing QR code popup after 1 second
    }, 1000);
}
});
    // Downloading QR code image
downloadBtn.addEventListener('click', () => {
    const imgUrl = url +  inp.value; // Generating QR code URL
    fetch(imgUrl) //calling API using fetch 
    .then((res) => res.blob()) //getting response and returning as blob
    .then((blob) => {               //getting blob data, blob is a file-like object of immutable, raw data 
        const link = document.createElement('a'); 
        link.href = URL.createObjectURL(blob); 
        link.download = 'qrcode.png'; // Setting download attribute with file name
        link.click();
    });
});
closeBtn.addEventListener('click', () => {
    qrPopup.classList.remove('show');
    mainContainer.classList.remove('blur');
});

