// Sample AI Tools Data
const aiTools = [
    {
        id: 1,
        icon: '✍️',
        name: 'ChatGPT',
        category: 'writing',
        description: 'Advanced AI assistant for writing, coding, and creative tasks',
        tags: ['Writing', 'Assistant'],
        link: 'https://chat.openai.com'
    },
    {
        id: 2,
        icon: '🎨',
        name: 'DALL-E',
        category: 'image',
        description: 'Generate images from text descriptions',
        tags: ['Image Generation', 'Creative'],
        link: 'https://openai.com/dall-e'
    },
    {
        id: 3,
        icon: '💻',
        name: 'GitHub Copilot',
        category: 'code',
        description: 'AI-powered code assistant for developers',
        tags: ['Coding', 'Development'],
        link: 'https://github.com/features/copilot'
    },
    {
        id: 4,
        icon: '📊',
        name: 'Claude',
        category: 'writing',
        description: 'Intelligent AI assistant by Anthropic',
        tags: ['Writing', 'Analysis'],
        link: 'https://claude.ai'
    },
    {
        id: 5,
        icon: '🎬',
        name: 'Midjourney',
        category: 'image',
        description: 'Create stunning images with AI',
        tags: ['Image Generation', 'Art'],
        link: 'https://midjourney.com'
    },
    {
        id: 6,
        icon: '⚡',
        name: 'Tabnine',
        category: 'code',
        description: 'AI code completion for all programming languages',
        tags: ['Coding', 'IDE Plugin'],
        link: 'https://tabnine.com'
    },
    {
        id: 7,
        icon: '📈',
        name: 'Jasper',
        category: 'writing',
        description: 'AI writing assistant for marketing and content',
        tags: ['Writing', 'Marketing'],
        link: 'https://jasper.ai'
    },
    {
        id: 8,
        icon: '⏱️',
        name: 'Notion AI',
        category: 'productivity',
        description: 'AI-powered productivity in Notion',
        tags: ['Productivity', 'Notes'],
        link: 'https://notion.so'
    },
    {
        id: 9,
        icon: '🔍',
        name: 'Perplexity AI',
        category: 'writing',
        description: 'AI search engine with real-time information',
        tags: ['Search', 'Research'],
        link: 'https://perplexity.ai'
    },
    {
        id: 10,
        icon: '✂️',
        name: 'Adobe Firefly',
        category: 'image',
        description: 'Generative AI for creative professionals',
        tags: ['Image Generation', 'Design'],
        link: 'https://adobe.com/products/firefly'
    },
    {
        id: 11,
        icon: '📱',
        name: 'Copilot for Microsoft 365',
        category: 'productivity',
        description: 'AI assistant integrated into Microsoft Office',
        tags: ['Productivity', 'Office'],
        link: 'https://microsoft.com/copilot'
    },
    {
        id: 12,
        icon: '🎯',
        name: 'Codeium',
        category: 'code',
        description: 'Free AI-powered code completion',
        tags: ['Coding', 'Free'],
        link: 'https://codeium.com'
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderTools(aiTools);
    setupEventListeners();
});

// Render tools to the grid
function renderTools(tools) {
    const toolsGrid = document.getElementById('toolsGrid');
    toolsGrid.innerHTML = '';

    if (tools.length === 0) {
        toolsGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 2rem;">No tools found.</p>';
        return;
    }

    tools.forEach(tool => {
        const toolCard = createToolCard(tool);
        toolsGrid.appendChild(toolCard);
    });
}

// Create a tool card element
function createToolCard(tool) {
    const card = document.createElement('div');
    card.className = 'tool-card';
    card.innerHTML = `
        <div class="tool-header">${tool.icon}</div>
        <div class="tool-body">
            <h3>${tool.name}</h3>
            <p>${tool.description}</p>
            <div class="tool-tags">
                ${tool.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <a href="${tool.link}" target="_blank" class="tool-link">Learn More →</a>
        </div>
    `;
    return card;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            const filtered = filter === 'all' 
                ? aiTools 
                : aiTools.filter(tool => tool.category === filter);
            
            renderTools(filtered);
        });
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const filtered = aiTools.filter(tool => 
            tool.name.toLowerCase().includes(searchTerm) ||
            tool.description.toLowerCase().includes(searchTerm) ||
            tool.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
        renderTools(filtered);
    });
}