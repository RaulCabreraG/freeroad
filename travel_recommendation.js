const searchInput = document.querySelector('#search-input');
const searchButton = document.querySelector('#search-button');
const clearButton = document.querySelector('#clear-button');

searchButton.addEventListener('click', () => {
  const value = searchInput.value.trim();
  if (value) {
    window.location.href = 'results.html?search=' + value;
    fetchData(value);
  } else {
    alert('Please enter a search term.');
  }
});

clearButton.addEventListener('click', () => {
  searchInput.value = '';
  window.location.href = 'travel_recommendation.html';
});

function fetchData(searchInputValue) {
  const input = searchInputValue.toLowerCase().trim();

  fetch('travel_recommendation_api.json')
    .then((response) => response.json())
    .then((data) => {
      let allItems = [];

      const flatCities = data.countries.flatMap(country => country.cities);
      const allDestinations = [
        ...flatCities,
        ...data.temples,
        ...data.beaches
      ];

      if (input === 'beach' || input === 'beaches') {
        allItems = data.beaches;
      } 
      else if (input === 'temple' || input === 'temples') {
        allItems = data.temples;
      } 
      else if (input === 'country' || input === 'countries') {
        allItems = flatCities;
      } 
      else {
        allItems = allDestinations.filter(item => 
          item.name.toLowerCase().includes(input)
        );
      }
      renderResults(allItems);
    })
    .catch(error => console.error('Error:', error));
}

function renderResults(results) {
  const heroResults = document.querySelector('#hero-results');
  heroResults.innerHTML = '';

  if (results.length === 0) {
      heroResults.innerHTML = '<p style="color:white;">No results found for your search.</p>';
      return;
  }

  results.forEach(item => {
      const card = document.createElement('div');
      card.classList.add('result-card');

      card.innerHTML = `
          <img src="${item.imageUrl}" alt="${item.name}">
          <div class="result-info">
              <h3>${item.name}</h3>
              <p>${item.description}</p>
          </div>
      `;
      heroResults.appendChild(card);
  });
}


const teamMembers = [
  {
    name: 'John Doe',
    title: 'CEO',
  },
  {
    name: 'Jane Smith',
    title: 'Team Lead',
  },
  {
    name: 'Bob Johnson',
    title: 'Delivery Head',
  },
];

const heroAbout = document.querySelector('#team-members');
if (heroAbout) {
  teamMembers.forEach((member) => {
    const { name, title } = member;
    const avatar = document.createElement('img');
    avatar.src = 'avatar.png';
    avatar.alt = `${name}'s Avatar`;

    const memberContainer = document.createElement('figure');
    memberContainer.classList.add('member');

    const memberInfo = document.createElement('figcaption');
    const nameElement = document.createElement('h3');
    nameElement.textContent = name;
    const titleElement = document.createElement('p');
    titleElement.textContent = title;

    memberInfo.appendChild(nameElement);
    memberInfo.appendChild(titleElement);

    memberContainer.appendChild(avatar);
    memberContainer.appendChild(memberInfo);

    heroAbout.appendChild(memberContainer);
  });
}