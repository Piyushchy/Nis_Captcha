// Image database - using placeholder images (replace with your own images)
const imageDatabase = {
  cars: [
    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=300&h=300&fit=crop'
  ],
  bikes: [
    'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=300&h=300&fit=crop'
  ],
  trees: [
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1511497584788-876760111969?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=300&h=300&fit=crop'
  ],
  flowers: [
    'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1597848212624-e2f5a2d6d8f2?w=300&h=300&fit=crop'
  ],
  buildings: [
    'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=300&fit=crop'
  ],
  animals: [
    'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=300&h=300&fit=crop'
  ]
};

let targetCategory = '';
let selectedImages = new Set();
let correctIndices = new Set();

// Shuffle array
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Generate CAPTCHA
function generateCaptcha() {
  const categories = Object.keys(imageDatabase);
  targetCategory = categories[Math.floor(Math.random() * categories.length)];
  
  // Update instruction text
  document.getElementById('targetCategory').textContent = targetCategory;
  
  // Get 3-4 target images and 5-6 other images
  const targetImages = shuffle(imageDatabase[targetCategory]).slice(0, 3);
  const otherCategories = categories.filter(cat => cat !== targetCategory);
  const otherImages = [];
  
  for (let i = 0; i < 6; i++) {
    const randomCat = otherCategories[Math.floor(Math.random() * otherCategories.length)];
    const randomImg = imageDatabase[randomCat][Math.floor(Math.random() * imageDatabase[randomCat].length)];
    otherImages.push(randomImg);
  }
  
  // Combine and shuffle
  const allImages = shuffle([...targetImages, ...otherImages]);
  
  // Track correct positions
  correctIndices.clear();
  targetImages.forEach(targetImg => {
    const index = allImages.indexOf(targetImg);
    if (index !== -1) correctIndices.add(index);
  });
  
  // Render grid
  const grid = document.getElementById('imageGrid');
  grid.innerHTML = '';
  
  allImages.forEach((imgUrl, index) => {
    const div = document.createElement('div');
    div.className = 'image-item';
    div.setAttribute('data-index', index);
    div.onclick = () => toggleSelection(index);
    
    const img = document.createElement('img');
    img.src = imgUrl;
    img.alt = 'CAPTCHA image';
    
    div.appendChild(img);
    grid.appendChild(div);
  });
  
  // Reset selections
  selectedImages.clear();
  setStatus('', '');
}

// Toggle image selection
function toggleSelection(index) {
  const item = document.querySelector(`.image-item[data-index="${index}"]`);
  
  if (selectedImages.has(index)) {
    selectedImages.delete(index);
    item.classList.remove('selected');
  } else {
    selectedImages.add(index);
    item.classList.add('selected');
  }
}

// Verify selection
function verifySelection() {
  if (selectedImages.size === 0) {
    setStatus('Please select at least one image.', 'error');
    return;
  }
  
  // Check if selected images match correct images
  const selectedArray = Array.from(selectedImages).sort();
  const correctArray = Array.from(correctIndices).sort();
  
  const isCorrect = selectedArray.length === correctArray.length && 
                    selectedArray.every((val, idx) => val === correctArray[idx]);
  
  if (isCorrect) {
    setStatus('✓ Verified successfully!', 'success');
  } else {
    setStatus('✗ Incorrect selection. Try again.', 'error');
    setTimeout(generateCaptcha, 1500);
  }
}

// Set status message
function setStatus(msg, type) {
  const el = document.getElementById('status');
  el.textContent = msg;
  el.className = 'status ' + (msg ? type : 'hidden');
}

// Initialize
generateCaptcha();