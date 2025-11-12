(function() {
  const profileImages = [
    'a1.svg', 'a2.svg', 'a3.svg', 'a4.svg', 'a5.svg', 'a7.svg', 'a8.svg', 'a9.svg',
    'a10.svg', 'a11.svg', 'a12.svg', 'a13.svg', 'a14.svg', 'a15.svg', 'a16.svg', 
    'a17.svg', 'a18.svg', 'a19.svg', 'a20.svg', 'a21.svg', 'a22.svg', 'a23.svg',
    'a24.svg', 'a25.svg', 'a26.svg', 'a27.svg', 'a28.svg'
  ];

  const addresses = [
    '0x7A3e...4Bc9', '0x9F2c...8D1a', '0x4E8b...2Af7', '0x1C5d...9Be3',
    '0x6D4a...7Fc2', '0x8B1e...3Da5', '0x2F9c...6Eb8', '0x5A7d...1Cb4',
    '0x3E6f...5Ad2', '0x9D1c...8Bf6', '0x2A8e...4Cd9', '0x7F3b...1De5',
    '0x4C9a...6Ef3', '0x8E2d...9Fa7', '0x1B5c...3Gb8', '0x6A4f...7He2'
  ];

  function addAnimationStyles() {
    if (document.querySelector('#vote-feed-animations')) return;
    
    const style = document.createElement('style');
    style.id = 'vote-feed-animations';
    style.textContent = `
      @keyframes slideInVote {
        from {
          transform: translateX(-20px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      
      @keyframes highlightVote {
        0% {
          background: rgba(108, 255, 50, 0.15);
        }
        100% {
          background: transparent;
        }
      }
      
      .vote-entry {
        animation: slideInVote 0.5s ease-out, highlightVote 2s ease-out;
      }
      
      .vote-entry img {
        transition: transform 0.3s ease;
      }
      
      .vote-entry:hover img {
        transform: scale(1.1);
      }
    `;
    document.head.appendChild(style);
  }

  function createVoteEntry() {
    const randomProfile = profileImages[Math.floor(Math.random() * profileImages.length)];
    const randomAddress = addresses[Math.floor(Math.random() * addresses.length)];
    
    const voteEntry = document.createElement('div');
    voteEntry.className = 'vote-entry';
    voteEntry.style.cssText = 'display: flex; align-items: center; gap: 0.75rem; padding: 0.5rem 0; border-radius: 0.5rem;';
    
    voteEntry.innerHTML = `
      <img src="${randomProfile}" alt="Profile" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover; flex-shrink: 0; border: 2px solid rgba(108, 255, 50, 0.3);">
      <div style="flex: 1;">
        <div class="vote-address" style="color: #fff; font-size: 0.875rem;">${randomAddress}</div>
        <div class="vote-action" style="color: #6CFF32; font-size: 0.75rem; font-weight: 600;">voted</div>
      </div>
      <div class="vote-time" style="color: #6b7280; font-size: 0.75rem;">just now</div>
    `;
    
    return voteEntry;
  }

  function updateVoteFeed() {
    const voteFeed = document.getElementById('voteFeed');
    if (!voteFeed) return;
    
    const newVote = createVoteEntry();
    voteFeed.insertBefore(newVote, voteFeed.firstChild);
    
    const voteEntries = voteFeed.querySelectorAll('.vote-entry');
    if (voteEntries.length > 6 && voteFeed.lastElementChild) {
      voteFeed.removeChild(voteFeed.lastElementChild);
    }
    
    const timeElements = voteFeed.querySelectorAll('.vote-time');
    timeElements.forEach((el, index) => {
      if (index === 0) {
        el.textContent = 'just now';
      } else if (index === 1) {
        el.textContent = '5s ago';
      } else if (index === 2) {
        el.textContent = '10s ago';
      } else if (index === 3) {
        el.textContent = '15s ago';
      } else if (index === 4) {
        el.textContent = '20s ago';
      } else {
        el.textContent = '25s ago';
      }
    });
  }

  function startVoteFeedAnimation() {
    addAnimationStyles();
    updateVoteFeed();
    setInterval(updateVoteFeed, 5000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startVoteFeedAnimation);
  } else {
    startVoteFeedAnimation();
  }
})();
