const images = [
    { src: 'Images/0_baby.png', age: 'Baby (0 years old)' },
    { src: 'Images/1_toddler.png', age: 'Toddler (2 years old)' },
    { src: 'Images/2_kiddo.png', age: 'Kiddo (6 years old)' },
    { src: 'Images/3_preteen.png', age: 'Pre-Teen (11 years old)' },
    { src: 'Images/4_highschool.png', age: 'High School (17 years old)' }
];

let currentIndex = 0;

function customFunction() {
    console.log("Changed the picture");
}

document.getElementById('clickBtn').addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % images.length;
    const mainImage = document.getElementById('mainImage');
    mainImage.src = images[currentIndex].src;
    customFunction();
});

document.getElementById('mouseoverImage').addEventListener('mouseover', function() {
    alert(`This was me: ${images[currentIndex].age}`);
});
