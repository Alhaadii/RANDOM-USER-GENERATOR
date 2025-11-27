const generateBtn = document.getElementById('generate-btn');

generateBtn.addEventListener('click', async () => {
    try {
        const response = await axios.get('https://randomuser.me/api/');
        const user = response.data.results[0];
        updateUserInfo(user);

    } catch (error) {
        console.error('Error fetching random user:', error);
    }
});

const updateUserInfo = (user) => {
    const imgElement = document.querySelector('#application img');
    const nameElement = document.querySelector('#application h2');
    const emailElement = document.querySelectorAll('#application h4')[1];
    const maleFemaleElement = document.querySelectorAll('#application h4')[0];
    const gender = user.gender;

    if (gender === 'male') {
        imgElement.style.borderColor = 'blue';
    } else if (gender === 'female') {
        imgElement.style.borderColor = 'pink';
    }
    imgElement.src = user.picture.large;
    nameElement.textContent = `${user.name.title} ${user.name.first} ${user.name.last}`;
    emailElement.textContent = user.email; 
    maleFemaleElement.textContent = gender
}