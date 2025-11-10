// Get stored properties or create empty list
let properties = JSON.parse(localStorage.getItem('properties')) || [];

// Handle adding new property
const form = document.getElementById('add-property-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newProperty = {
      id: Date.now(),
      title: document.getElementById('title').value,
      location: document.getElementById('location').value,
      price: document.getElementById('price').value,
      image: document.getElementById('image').value,
      description: document.getElementById('description').value
    };
    properties.push(newProperty);
    localStorage.setItem('properties', JSON.stringify(properties));
    alert('Property added successfully!');
    window.location.href = 'index.html';
  });
}

// Show property list on homepage
const propertyList = document.getElementById('property-list');
if (propertyList) {
  if (properties.length === 0) {
    propertyList.innerHTML = '<p>No properties yet. Add one!</p>';
  } else {
    propertyList.innerHTML = properties.map(p => `
      <div class="property">
        <img src="${p.image}" alt="${p.title}">
        <h3>${p.title}</h3>
        <p>${p.location}</p>
        <p>₹${p.price}</p>
        <button onclick="viewProperty(${p.id})">View Details</button>
      </div>
    `).join('');
  }
}

// Show single property details
const propertyDetail = document.getElementById('property-detail');
if (propertyDetail) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const prop = properties.find(p => p.id == id);
  if (prop) {
    propertyDetail.innerHTML = `
      <img src="${prop.image}" style="width:300px;border-radius:10px;">
      <h2>${prop.title}</h2>
      <p><b>Location:</b> ${prop.location}</p>
      <p><b>Price:</b> ₹${prop.price}</p>
      <p>${prop.description}</p>
    `;
  }
}

// Redirect to details page
function viewProperty(id) {
  window.location.href = `property.html?id=${id}`;
}
