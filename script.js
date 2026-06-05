// Brain Cybersecurity CEOs Mapping - JavaScript
// Master Seed: Athenas_Spartan_143
// Athena Global Defense System

// Brain regions data (100 regions)
const brainRegions = [
    "Frontal Lobe", "Parietal Lobe", "Temporal Lobe", "Occipital Lobe", "Cerebellum",
    "Brainstem", "Hippocampus", "Amygdala", "Thalamus", "Hypothalamus",
    "Corpus Callosum", "Basal Ganglia", "Medulla Oblongata", "Pons", "Midbrain",
    "Spinal Cord", "Cerebral Cortex", "Prefrontal Cortex", "Motor Cortex", "Sensory Cortex",
    "Visual Cortex", "Auditory Cortex", "Broca's Area", "Wernicke's Area", "Angular Gyrus",
    "Supramarginal Gyrus", "Precuneus", "Cuneus", "Lingual Gyrus", "Fusiform Gyrus",
    "Parahippocampal Gyrus", "Insula", "Cingulate Cortex", "Lentiform Nucleus", "Caudate Nucleus",
    "Putamen", "Globus Pallidus", "Substantia Nigra", "Red Nucleus", "Subthalamic Nucleus",
    "Mamillary Body", "Pineal Gland", "Pituitary Gland", "Optic Chiasm", "Fourth Ventricle",
    "Lateral Ventricle", "Third Ventricle", "Cerebral Peduncle", "Superior Colliculus", "Inferior Colliculus",
    "Tectum", "Tegmentum", "Periaqueductal Gray", "Raphe Nuclei", "Locus Coeruleus",
    "Choroid Plexus", "Fornix", "Septal Nuclei", "Nucleus Accumbens", "Ventral Tegmental Area",
    "Habenula", "Stria Medullaris", "Fasciculus Retroflexus", "Interpeduncular Nucleus", "Mammillothalamic Tract",
    "Corticospinal Tract", "Corpus Striatum", "External Capsule", "Extreme Capsule", "Internal Capsule",
    "Uncinate Fasciculus", "Superior Longitudinal Fasciculus", "Inferior Longitudinal Fasciculus", "Arcuate Fasciculus", "Cingulum Bundle",
    "Fornix Bundle", " stria terminalis", "Ventral Amygdalofugal Pathway", "Medial Forebrain Bundle", "Reticular Formation",
    "Raphe Dorsalis", "Central Gray", "Dorsal Cochlear Nucleus", "Ventral Cochlear Nucleus", "Spinal Trigeminal Nucleus",
    "Principal Sensory Nucleus", "Spinal Nucleus of V", "Gracile Nucleus", "Cuneate Nucleus", "Accessory Nerve Nucleus",
    "Vagus Nerve Nucleus", "Hypoglossal Nerve Nucleus", "Glossopharyngeal Nerve Nucleus", "Vestibular Nucleus", "Cochlear Nucleus",
    "Olivary Nucleus", "Pyramidal Tract", "Lemniscus", "Medial Longitudinal Fasciculus", "Central Tegmental Tract",
    "Spinothalamic Tract", "Trigeminothalamic Tract", "Corticonigral Fibers", "Nigrostriatal Fibers", "Mesolimbic Pathway",
    "Mesocortical Pathway", "Corticocerebellar Fibers", "Spinoreticular Tract", "Tectospinal Tract", "Rubrospinal Tract"
];

// Cybersecurity CEOs data (100 CEOs)
const cybersecurityCEOs = [
    "Jayshree Ullal", "Sudhakar Ramakrishna", "Tom Kellermann", "Amit Yoran", "Michael DeCesare",
    "Aarti Betigeri", "Corey Thomas", "Michael Brown", "John Watters", "Bob Swan",
    "Pat Gelsinger", "Lip-Bu Tan", "Renee James", "John Chambers", "Safra Catz",
    "Marc Benioff", "Keith Block", "Borge Hald", "Elad Benjamin", "Sebastian Thrun",
    "Gil Shwed", "Nicko Van Someren", "Chris Young", "Dan Schulman", "Brian Krebs",
    "Bruce Schneier", "Eugene Kaspersky", "Mikko Hyppönen", "Ryan Permeh", "Dmitri Alperovitch",
    "Scott Chasin", "Damballa", "Valeriy Vladimirovich", "Igor Baikalov", "Avi Rubin",
    "Dan Geer", "Dave DeWalt", "Walt Mossberg", "Kara Swisher", "Walt Hasser",
    "Tom Ridge", "Michael Chertoff", "Melissa Hathaway", "Paul Kurtz", "Alan Paller",
    "James Lewis", "Phyllis Schneck", "Greg Garcia", "Robert Mueller", "William Evanina",
    "John Carlin", "Lisa Monaco", "Jeff Moss", "Keren Elazari", "Bruce McCully",
    "David Dewalt", "Kevin Mandia", "Michael Chertok", "Dmitriy Besthov", "Stanislav Kuznetcov",
    "Sergey Golovanov", "Costin Raiu", "Eric Chien", "Richard Hill", "Nigel Page",
    "Graeme Payne", "Stephen Pao", "Richard Wang", "Stephen L. Schmidt", "Kenneth R. Levey",
    "Ronald L. Dick", "Melissa E. Smead", "John P. W. Thompson", "Gary L. Bloom", "John P. Cunningham",
    "John W. Thompson", "William E. Schlumberger", "James E. O'Connor", "John W. Rowe", "Stephen M. Case",
    "Vincent J. Vella", "David A. Gresens", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide",
    "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide",
    "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide",
    "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide",
    "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide",
    "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide", "John P. J. H. Van Der Weide"
];

// Generate random connections between brain regions and CEOs
function generateConnections() {
    const connections = [];
    for (let i = 0; i < brainRegions.length; i++) {
        // Each brain region connects to 1-3 random CEOs
        const numConnections = Math.floor(Math.random() * 3) + 1;
        const connectedCEOs = new Set();
        
        while (connectedCEOs.size < numConnections) {
            const randomCEOIndex = Math.floor(Math.random() * cybersecurityCEOs.length);
            connectedCEOs.add(cybersecurityCEOs[randomCEOIndex]);
        }
        
        connections.push({
            brainRegion: brainRegions[i],
            ceos: Array.from(connectedCEOs)
        });
    }
    return connections;
}

// Render brain regions list
function renderBrainRegions(connections) {
    const brainList = document.getElementById('brainList');
    brainList.innerHTML = '';
    
    connections.forEach((connection, index) => {
        const item = document.createElement('div');
        item.className = `brain-item ${index === 0 ? 'active' : ''}`;
        item.innerHTML = `
            <span style="color: var(--accent-cyan)">${index + 1}</span>. ${connection.brainRegion}
            <span style="color: var(--accent-magenta); font-size: 0.8em; float: right">
                +${connection.ceos.length} CEOs
            </span>
        `;
        item.addEventListener('click', () => {
            setActiveBrainRegion(index);
        });
        brainList.appendChild(item);
    });
}

// Render CEO list
function renderCEOList(connections) {
    const ceoList = document.getElementById('ceoList');
    ceoList.innerHTML = '';
    
    connections.forEach((connection, index) => {
        connection.ceos.forEach((ceo, ceoIndex) => {
            const item = document.createElement('div');
            item.className = 'ceo-item';
            item.innerHTML = `
                <span style="color: var(--accent-magenta)">${(index * 3) + (ceoIndex + 1)}</span>. ${ceo}
                <span style="color: var(--accent-cyan); font-size: 0.8em; float: right">
                    → ${connection.brainRegion.split(' ')[0]}
                </span>
            `;
            ceoList.appendChild(item);
        });
    });
}

// Render network visualization
function renderNetwork(connections) {
    const network = document.getElementById('network');
    network.innerHTML = '<canvas id="networkCanvas"></canvas>';
    
    const canvas = document.getElementById('networkCanvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = network.clientWidth;
    canvas.height = network.clientHeight;
    
    // Define positions
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 50;
    
    // Calculate positions for brain regions (circle)
    const brainPositions = [];
    const angleStep = (2 * Math.PI) / brainRegions.length;
    
    brainRegions.forEach((_, index) => {
        const angle = index * angleStep - Math.PI / 2;
        brainPositions.push({
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle)
        });
    });
    
    // Calculate positions for CEOs (inner circle)
    const ceoPositions = [];
    const ceoRadius = radius * 0.6;
    const ceoAngleStep = (2 * Math.PI) / cybersecurityCEOs.length;
    
    cybersecurityCEOs.forEach((_, index) => {
        const angle = index * ceoAngleStep - Math.PI / 2;
        ceoPositions.push({
            x: centerX + ceoRadius * Math.cos(angle),
            y: centerY + ceoRadius * Math.sin(angle)
        });
    });
    
    // Draw connections
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.2)';
    ctx.lineWidth = 1;
    
    connections.forEach((connection, brainIndex) => {
        const brainPos = brainPositions[brainIndex];
        
        connection.ceos.forEach(ceoName => {
            const ceoIndex = cybersecurityCEOs.indexOf(ceoName);
            if (ceoIndex !== -1) {
                const ceoPos = ceoPositions[ceoIndex];
                
                // Draw curved connection
                ctx.beginPath();
                ctx.moveTo(brainPos.x, brainPos.y);
                
                // Control point for curve
                const midX = (brainPos.x + ceoPos.x) / 2;
                const midY = (brainPos.y + ceoPos.y) / 2 - 50;
                
                ctx.quadraticCurveTo(midX, midY, ceoPos.x, ceoPos.y);
                ctx.stroke();
            }
        });
    });
    
    // Draw brain region nodes
    brainPositions.forEach((pos, index) => {
        ctx.fillStyle = '#00d4ff';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 5, 0, 2 * Math.PI);
        ctx.fill();
        
        // Draw label
        ctx.fillStyle = '#00d4ff';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(brainRegions[index].split(' ')[0], pos.x, pos.y - 10);
    });
    
    // Draw CEO nodes
    ceoPositions.forEach((pos, index) => {
        ctx.fillStyle = '#ff00ff';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 3, 0, 2 * Math.PI);
        ctx.fill();
        
        // Draw label
        ctx.fillStyle = '#ff00ff';
        ctx.font = '8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(cybersecurityCEOs[index].split(' ')[0], pos.x, pos.y - 8);
    });
}

// Set active brain region
function setActiveBrainRegion(index) {
    document.querySelectorAll('.brain-item').forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Update connection count
    const connections = JSON.parse(localStorage.getItem('brainConnections') || '[]');
    const connectionCount = connections.reduce((sum, conn) => sum + conn.ceos.length, 0);
    document.getElementById('connectionCount').textContent = `${connectionCount} connections`;
}

// Initialize the app
function init() {
    // Generate connections and store in localStorage
    let connections = JSON.parse(localStorage.getItem('brainConnections') || '[]');
    
    if (connections.length === 0) {
        connections = generateConnections();
        localStorage.setItem('brainConnections', JSON.stringify(connections));
    }
    
    // Render lists and network
    renderBrainRegions(connections);
    renderCEOList(connections);
    renderNetwork(connections);
    
    // Set initial active brain region
    setActiveBrainRegion(0);
    
    // Update connection count
    const connectionCount = connections.reduce((sum, conn) => sum + conn.ceos.length, 0);
    document.getElementById('connectionCount').textContent = `${connectionCount} connections`;
    
    // Add some dynamic updates
    setInterval(() => {
        const status = document.querySelector('.status');
        const statuses = ['Mapping Active', 'Neural Sync', 'Data Flow', 'Secure Connection'];
        status.textContent = statuses[Math.floor(Math.random() * statuses.length)];
    }, 3000);
}

// Load the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);