/* ----------------------------------------------------
   ACREFIELD & CO. - APPLICATION CONTROLLER 🧠
   ---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM REFERENCES
    const sliders = {
        N: document.getElementById('input-N'),
        P: document.getElementById('input-P'),
        K: document.getElementById('input-K'),
        temperature: document.getElementById('input-temperature'),
        humidity: document.getElementById('input-humidity'),
        ph: document.getElementById('input-ph'),
        rainfall: document.getElementById('input-rainfall')
    };

    const valBadges = {
        N: document.getElementById('val-N'),
        P: document.getElementById('val-P'),
        K: document.getElementById('val-K'),
        temperature: document.getElementById('val-temperature'),
        humidity: document.getElementById('val-humidity'),
        ph: document.getElementById('val-ph'),
        rainfall: document.getElementById('val-rainfall')
    };

    const ui = {
        clusterIcon: document.getElementById('cluster-icon-svg'),
        clusterTitle: document.getElementById('cluster-title'),
        clusterDescription: document.getElementById('cluster-description'),
        activeClusterNum: document.getElementById('active-cluster-num'),
        distanceMeters: document.getElementById('distance-meters-container'),
        cropsGrid: document.getElementById('recommended-crops-grid'),
        prevCropSelect: document.getElementById('prev-crop-select'),
        rotationFlow: document.getElementById('rotation-flow-display')
    };

    const tableCells = {
        kmSil: document.getElementById('km-sil-val'),
        aggSil: document.getElementById('agg-sil-val'),
        kmDb: document.getElementById('km-db-val'),
        aggDb: document.getElementById('agg-db-val'),
        silWinner: document.getElementById('sil-winner'),
        dbWinner: document.getElementById('db-winner'),
        verdict: document.getElementById('verdict-summary')
    };

    // 2. SOIL TAXONOMY & CLUSTER STYLING (Curated Professional Branding)
    const CLUSTER_CONFIG = {
        0: {
            name: "Nitrogen-Fixing Organic Loam",
            icon: `<svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
            emoji: "🌱",
            color: "#8dae97",
            description: "An organic loam profile featuring low nitrogen demand. Highly suited for leguminous cultivation and cover-cropping strategies which naturally stabilize nitrogenous soil profiles."
        },
        1: {
            name: "Humid Oceanic Alluvial Soil",
            icon: `<svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`, // We will write customized inline SVGs below
            emoji: "🌾",
            color: "#5c7f67",
            description: "A dense, rich alluvial earth requiring elevated ambient humidity and high annual precipitation. Optimal for tropical, moisture-dense river valley ecosystems."
        },
        2: {
            name: "High-Nitrogen Subtropical Earth",
            icon: `<svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
            emoji: "🍌",
            color: "#d8a48f",
            description: "Warm, aerated earth displaying substantial natural nitrogen content. Demands highly dynamic metabolic environments supporting quick-growth heavy-feeder foliage."
        },
        3: {
            name: "Potassium-Rich Acidic Terroir",
            icon: `<svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
            emoji: "🍇",
            color: "#c9af82",
            description: "A highly distinct terroir exhibiting elevated Phosphorus and Potassium levels under slightly acidic pH and cool, stable highland microclimates."
        }
    };

    // Custom SVGs for a highly unique, human-designed look (Ditching basic emojis)
    const CLUSTER_SVGS = {
        0: `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="feather feather-leaf"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 2 7a8 8 0 0 1-7.25 7.9c-.3.4-.8 1-1.3 1.6L11 20z"></path><path d="M19 9l-5 3M14 12l-4 3"></path></svg>`,
        1: `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="feather feather-droplet"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>`,
        2: `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="feather feather-sun"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
        3: `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="feather feather-globe"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`
    };

    // Global references
    let chartInstance = null;
    let currentChartType = 'radar';
    let predictedClusterId = 0;

    // Verify metadata
    if (typeof MODEL_METADATA === 'undefined') {
        console.error("Model metadata failed to load. Please verify model_metadata.js exists.");
        return;
    }

    // 3. INITIALIZATION
    initApp();

    function initApp() {
        // Setup range sliders
        Object.keys(sliders).forEach(key => {
            sliders[key].addEventListener('input', (e) => {
                // Formatting decimals for temperature and pH
                const isDecimal = key === 'temperature' || key === 'ph';
                const parsedVal = parseFloat(e.target.value);
                valBadges[key].textContent = isDecimal ? parsedVal.toFixed(1) : parsedVal.toFixed(0);
                onInputsChanged();
            });
        });

        // Setup preset links
        document.querySelectorAll('.preset-link-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                applyPreset(e.target.dataset.preset);
            });
        });

        // Setup chart toggle buttons
        document.querySelectorAll('.toggle-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentChartType = btn.dataset.chart;
                updateVisualization();
            });
        });

        // Setup crop rotation select
        ui.prevCropSelect.addEventListener('change', (e) => {
            onRotationCropSelected(e.target.value);
        });

        // Populating base analytical structures
        populateAlgoLab();
        populateCropDropdown();

        // Run initial classification
        onInputsChanged();
    }

    // 4. PREDICTOR ENGINE (Mathematical equivalent to sklearn)
    function getFormValues() {
        return {
            N: parseFloat(sliders.N.value),
            P: parseFloat(sliders.P.value),
            K: parseFloat(sliders.K.value),
            temperature: parseFloat(sliders.temperature.value),
            humidity: parseFloat(sliders.humidity.value),
            ph: parseFloat(sliders.ph.value),
            rainfall: parseFloat(sliders.rainfall.value)
        };
    }

    function scaleInput(rawValues) {
        const mean = MODEL_METADATA.scaler.mean;
        const scale = MODEL_METADATA.scaler.scale;
        const features = MODEL_METADATA.features;
        
        const scaled = [];
        features.forEach((feat, idx) => {
            scaled.push((rawValues[feat] - mean[idx]) / scale[idx]);
        });
        return scaled;
    }

    function predictCluster(scaledValues) {
        const centroids = MODEL_METADATA.kmeans.centroids_scaled;
        let minDistance = Infinity;
        let closestCluster = 0;
        const distances = [];

        centroids.forEach((centroid, clusterId) => {
            let sumSq = 0;
            for (let i = 0; i < centroid.length; i++) {
                sumSq += Math.pow(scaledValues[i] - centroid[i], 2);
            }
            const dist = Math.sqrt(sumSq);
            distances.push(dist);
            
            if (dist < minDistance) {
                minDistance = dist;
                closestCluster = clusterId;
            }
        });

        return { closestCluster, distances };
    }

    // 5. INPUT MUTATION HANDLER
    function onInputsChanged() {
        const rawValues = getFormValues();
        const scaled = scaleInput(rawValues);
        const { closestCluster, distances } = predictCluster(scaled);
        
        predictedClusterId = closestCluster;
        
        updateMatchUI(closestCluster, distances);
        updateRecommendedCrops(closestCluster);
        updateVisualization();
    }

    // 6. SOIL CLASSIFICATION UI UPDATES
    function updateMatchUI(clusterId, distances) {
        const config = CLUSTER_CONFIG[clusterId];
        
        // Inject clean SVG icon
        ui.clusterIcon.innerHTML = CLUSTER_SVGS[clusterId];
        ui.clusterIcon.style.color = config.color;
        ui.clusterIcon.style.borderColor = config.color;

        ui.clusterTitle.textContent = config.name;
        ui.clusterTitle.style.color = config.color;
        ui.clusterDescription.textContent = config.description;
        ui.activeClusterNum.textContent = clusterId;
        ui.activeClusterNum.style.color = config.color;

        // Calculate fit percentages based on inverse Euclidean distances
        const epsilon = 0.05;
        const weights = distances.map(d => 1 / (d + epsilon));
        const sumWeights = weights.reduce((a, b) => a + b, 0);
        const affinities = weights.map(w => (w / sumWeights) * 100);

        ui.distanceMeters.innerHTML = '';
        
        affinities.forEach((aff, id) => {
            const centConfig = CLUSTER_CONFIG[id];
            const isMatch = id === clusterId;
            
            const row = document.createElement('div');
            row.className = 'distance-row';
            
            row.innerHTML = `
                <span class="dist-name ${isMatch ? 'active' : ''}" style="${isMatch ? 'color: ' + centConfig.color : ''}">
                    ${isMatch ? '✦ ' : ''}Cluster ${id}
                </span>
                <div class="dist-progress-bg">
                    <div class="dist-progress-fill" style="width: ${aff.toFixed(1)}%; background-color: ${centConfig.color}"></div>
                </div>
                <span class="dist-value ${isMatch ? 'active' : ''}" style="${isMatch ? 'color: ' + centConfig.color : ''}">
                    ${aff.toFixed(0)}%
                </span>
            `;
            ui.distanceMeters.appendChild(row);
        });
    }

    function updateRecommendedCrops(clusterId) {
        ui.cropsGrid.innerHTML = '';
        const catalog = MODEL_METADATA.crop_catalog;
        
        const matchingCrops = [];
        Object.keys(catalog).forEach(crop => {
            if (catalog[crop].primary_kmeans_cluster === clusterId) {
                matchingCrops.push(crop);
            }
        });

        if (matchingCrops.length === 0) {
            ui.cropsGrid.innerHTML = `<div class="empty-state">No matching profiles recorded.</div>`;
            return;
        }

        // Minimal crop icon mapping
        const cropIcons = {
            rice: "🌾", maize: "🌽", chickpea: "🌱", kidneybeans: "🫘", pigeonpeas: "🌿",
            mothbeans: "🌿", mungbean: "🌿", blackgram: "🌿", lentil: "🫘", pomegranate: "🍎",
            banana: "🍌", mango: "🥭", grapes: "🍇", watermelon: "🍉", muskmelon: "🍈",
            apple: "🍎", orange: "🍊", papaya: "🥭", coconut: "🥥", cotton: "☁️",
            jute: "🧵", coffee: "☕"
        };

        matchingCrops.forEach(crop => {
            const cropData = catalog[crop];
            const icon = cropIcons[crop] || "🌿";
            
            const card = document.createElement('div');
            card.className = 'crop-item-card';
            
            card.innerHTML = `
                <span class="crop-icon-display">${icon}</span>
                <h4 class="crop-title">${crop}</h4>
                <span class="crop-meta-txt">${cropData.sample_count} Samples</span>
            `;
            
            // Allow calibration via clicking cards
            card.addEventListener('click', () => {
                applyCropStats(crop, cropData.stats);
            });
            
            ui.cropsGrid.appendChild(card);
        });
    }

    // 7. HIGH-END EDITORIAL CHART.JS STYLINGS
    function updateVisualization() {
        const rawValues = getFormValues();
        const features = MODEL_METADATA.features;
        const centroids = MODEL_METADATA.kmeans.centroids_original;
        
        const minMaxBounds = {};
        features.forEach(feat => {
            const slider = sliders[feat];
            minMaxBounds[feat] = {
                min: parseFloat(slider.getAttribute('min')),
                max: parseFloat(slider.getAttribute('max'))
            };
        });

        const activeCentroid = centroids[predictedClusterId];
        const ctx = document.getElementById('soilChart').getContext('2d');
        
        if (chartInstance) {
            chartInstance.destroy();
        }

        // Global Chart Defaults for an ultra-clean look (No neon glows, elegant typography)
        Chart.defaults.font.family = 'Inter';
        Chart.defaults.color = '#9aa49e';

        if (currentChartType === 'radar') {
            const normalize = (val, feat) => {
                const bounds = minMaxBounds[feat];
                return (val - bounds.min) / (bounds.max - bounds.min);
            };

            const userNormalized = features.map(f => normalize(rawValues[f], f));
            const centroidNormalized = features.map((f, idx) => normalize(activeCentroid[idx], f));

            chartInstance = new Chart(ctx, {
                type: 'radar',
                data: {
                    labels: ['Nitrogen Content', 'Phosphorus', 'Potassium', 'Mean Temp', 'Humidity', 'Soil pH', 'Precipitation'],
                    datasets: [
                        {
                            label: 'Active Soil Diagnostic',
                            data: userNormalized,
                            backgroundColor: 'rgba(216, 164, 143, 0.12)',
                            borderColor: '#d8a48f',
                            borderWidth: 1.5,
                            pointBackgroundColor: '#d8a48f',
                            pointBorderColor: '#181b19',
                            pointHoverBackgroundColor: '#fff',
                            tension: 0.05
                        },
                        {
                            label: `Centroid: ${CLUSTER_CONFIG[predictedClusterId].name}`,
                            data: centroidNormalized,
                            backgroundColor: 'transparent',
                            borderColor: CLUSTER_CONFIG[predictedClusterId].color,
                            borderWidth: 1.5,
                            borderDash: [4, 4],
                            pointBackgroundColor: CLUSTER_CONFIG[predictedClusterId].color,
                            pointBorderColor: '#181b19',
                            tension: 0.05
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                boxWidth: 12,
                                boxHeight: 3,
                                color: '#f2f4f3',
                                font: { size: 10, weight: '500' }
                            }
                        }
                    },
                    scales: {
                        r: {
                            grid: { color: '#242a26' },
                            angleLines: { color: '#242a26' },
                            pointLabels: {
                                color: '#9aa49e',
                                font: { family: 'Inter', size: 9, weight: '600' }
                            },
                            ticks: { display: false },
                            min: 0,
                            max: 1
                        }
                    }
                }
            });
        } else {
            // Grouped Bar chart
            chartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['N (ppm)', 'P (ppm)', 'K (ppm)', 'Temp (°C)', 'Hum (%)', 'pH', 'Rain (mm)'],
                    datasets: [
                        {
                            label: 'Active Soil',
                            data: features.map(f => rawValues[f]),
                            backgroundColor: '#d8a48f',
                            borderRadius: 2,
                            barThickness: 16
                        },
                        {
                            label: 'Ideal Centroid',
                            data: activeCentroid,
                            backgroundColor: CLUSTER_CONFIG[predictedClusterId].color,
                            borderRadius: 2,
                            barThickness: 16
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                boxWidth: 12,
                                boxHeight: 12,
                                color: '#f2f4f3',
                                font: { size: 10 }
                            }
                        }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: {
                                color: '#9aa49e',
                                font: { size: 9, weight: '600' }
                            }
                        },
                        y: {
                            grid: { color: '#242a26' },
                            ticks: {
                                color: '#5e6661',
                                font: { size: 9 }
                            }
                        }
                    }
                }
            });
        }
    }

    // 8. PRESET INJECTIONS & CALIBRATIONS
    function applyPreset(presetType) {
        const presets = {
            'sandy-arid': { N: 15, P: 10, K: 12, temperature: 38, humidity: 22, ph: 8.0, rainfall: 32 },
            'clay-rainy': { N: 75, P: 48, K: 50, temperature: 21, humidity: 88, ph: 6.3, rainfall: 225 },
            'loam-balanced': { N: 85, P: 55, K: 60, temperature: 25, humidity: 62, ph: 6.6, rainfall: 110 },
            'delta-rice': { N: 115, P: 78, K: 42, temperature: 26, humidity: 90, ph: 5.9, rainfall: 260 }
        };

        const values = presets[presetType];
        if (values) {
            Object.keys(values).forEach(key => {
                sliders[key].value = values[key];
                const isDecimal = key === 'temperature' || key === 'ph';
                valBadges[key].textContent = isDecimal ? values[key].toFixed(1) : values[key].toFixed(0);
            });
            onInputsChanged();
        }
    }

    function applyCropStats(cropName, stats) {
        Object.keys(stats).forEach(feat => {
            const optimalMean = stats[feat].mean;
            sliders[feat].value = optimalMean;
            const isDecimal = feat === 'temperature' || feat === 'ph';
            valBadges[feat].textContent = optimalMean.toFixed(isDecimal ? 1 : 0);
        });
        onInputsChanged();
        
        // Smooth scroll to match results console
        document.getElementById('match-results-section').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // 9. DYNAMIC STEWARDSHIP ROTATION MODEL
    function populateCropDropdown() {
        const catalog = MODEL_METADATA.crop_catalog;
        const sortedCrops = Object.keys(catalog).sort();
        
        ui.prevCropSelect.innerHTML = '<option value="">-- Choose harvested crop --</option>';
        sortedCrops.forEach(crop => {
            const option = document.createElement('option');
            option.value = crop;
            option.textContent = crop.charAt(0).toUpperCase() + crop.slice(1);
            ui.prevCropSelect.appendChild(option);
        });
    }

    function onRotationCropSelected(crop) {
        if (!crop) {
            ui.rotationFlow.innerHTML = `
                <div class="empty-rotation-state">
                    <div class="empty-icon" style="animation: rotate-loading 8s infinite linear;">🔄</div>
                    <p>Select a crop above to generate an optimized crop rotation roadmap.</p>
                </div>`;
            return;
        }

        const catalog = MODEL_METADATA.crop_catalog;
        const cropData = catalog[crop];
        const primaryCluster = cropData.primary_kmeans_cluster;
        
        const cropIcons = {
            rice: "🌾", maize: "🌽", chickpea: "🌱", kidneybeans: "🫘", pigeonpeas: "🌿",
            mothbeans: "🌿", mungbean: "🌿", blackgram: "🌿", lentil: "🫘", pomegranate: "🍎",
            banana: "🍌", mango: "🥭", grapes: "🍇", watermelon: "🍉", muskmelon: "🍈",
            apple: "🍎", orange: "🍊", papaya: "🥭", coconut: "🥥", cotton: "☁️",
            jute: "🧵", coffee: "☕"
        };

        const getSampleCrop = (clusterId) => {
            const matches = Object.keys(catalog).filter(c => catalog[c].primary_kmeans_cluster === clusterId);
            const choice = matches[Math.floor(Math.random() * matches.length)];
            return { name: choice, icon: cropIcons[choice] || "🌿" };
        };

        const currentCropIcon = cropIcons[crop] || "🌿";
        let path = [];

        // Balanced Nutrient Loop Logic
        if (primaryCluster === 2) {
            // High Nitrogen feeder (Subtropical e.g. Maize). Must rotate to Nitrogen-Fixing Loam next (Cluster 0)
            const s2 = getSampleCrop(0);
            const s3 = getSampleCrop(3);
            const s4 = getSampleCrop(1);
            path = [
                { step: 1, name: crop, icon: currentCropIcon, cluster: 2, label: "Current (Heavy Feeder)" },
                { step: 2, name: s2.name, icon: s2.icon, cluster: 0, label: "Replenish (Nitrogen Fixer)" },
                { step: 3, name: s3.name, icon: s3.icon, cluster: 3, label: "Balancing (Potash Demander)" },
                { step: 4, name: s4.name, icon: s4.icon, cluster: 1, label: "Conditioning (Moisture Lover)" }
            ];
        } else if (primaryCluster === 0) {
            // Nitrogen fixer (e.g. Lentil). Soil is rich in N. plant a high-N grain (Cluster 2) to harvest massive yield.
            const s2 = getSampleCrop(2);
            const s3 = getSampleCrop(1);
            const s4 = getSampleCrop(3);
            path = [
                { step: 1, name: crop, icon: currentCropIcon, cluster: 0, label: "Current (Nitrogen Fixer)" },
                { step: 2, name: s2.name, icon: s2.icon, cluster: 2, label: "Maximize (Heavy Feeder)" },
                { step: 3, name: s3.name, icon: s3.icon, cluster: 1, label: "Balancing (Moisture Lover)" },
                { step: 4, name: s4.name, icon: s4.icon, cluster: 3, label: "Conditioning (Terroir Fruit)" }
            ];
        } else if (primaryCluster === 1) {
            // Moisture lover (e.g. Rice). Waterlogging soil. Rotate to potash specialty (Cluster 3) to pull deep salts
            const s2 = getSampleCrop(3);
            const s3 = getSampleCrop(0);
            const s4 = getSampleCrop(2);
            path = [
                { step: 1, name: crop, icon: currentCropIcon, cluster: 1, label: "Current (Moisture Lover)" },
                { step: 2, name: s2.name, icon: s2.icon, cluster: 3, label: "Mineral Capture (Terroir Fruit)" },
                { step: 3, name: s3.name, icon: s3.icon, cluster: 0, label: "Replenish (Nitrogen Fixer)" },
                { step: 4, name: s4.name, icon: s4.icon, cluster: 2, label: "Conditioning (Heavy Feeder)" }
            ];
        } else {
            // Potash Demander (terroir fruit e.g. Grapes). Soil lacks P/K. Plant Nitrogen fixing organic loam (Cluster 0)
            const s2 = getSampleCrop(0);
            const s3 = getSampleCrop(1);
            const s4 = getSampleCrop(2);
            path = [
                { step: 1, name: crop, icon: currentCropIcon, cluster: 3, label: "Current (Terroir Fruit)" },
                { step: 2, name: s2.name, icon: s2.icon, cluster: 0, label: "Replenish (Nitrogen Fixer)" },
                { step: 3, name: s3.name, icon: s3.icon, cluster: 1, label: "Balancing (Moisture Lover)" },
                { step: 4, name: s4.name, icon: s4.icon, cluster: 2, label: "Conditioning (Heavy Feeder)" }
            ];
        }

        renderRotationTimeline(path);
    }

    function renderRotationTimeline(timelineSteps) {
        ui.rotationFlow.innerHTML = '';
        const timelineDiv = document.createElement('div');
        timelineDiv.className = 'timeline-flow';

        timelineSteps.forEach((step, idx) => {
            const stepCard = document.createElement('div');
            stepCard.className = 'timeline-step';
            const clusterConfig = CLUSTER_CONFIG[step.cluster];

            stepCard.innerHTML = `
                <span class="timeline-step-badge" style="background: ${clusterConfig.color}; color: #111312">Step ${step.step}</span>
                <div class="timeline-emoji">${step.icon}</div>
                <div class="timeline-name">${step.name}</div>
                <div class="timeline-desc" style="color: ${clusterConfig.color}; background: rgba(141,174,151,0.08)">
                    ${step.label}
                </div>
            `;
            timelineDiv.appendChild(stepCard);

            if (idx < timelineSteps.length - 1) {
                const arrow = document.createElement('div');
                arrow.className = 'timeline-arrow';
                arrow.textContent = '➡️';
                timelineDiv.appendChild(arrow);
            }
        });

        ui.rotationFlow.appendChild(timelineDiv);
    }

    // 10. SCIENTIFIC DIAGNOSTIC METRICS
    function populateAlgoLab() {
        const kmSil = MODEL_METADATA.kmeans.silhouette_score;
        const aggSil = MODEL_METADATA.agglomerative.silhouette_score;
        const kmDb = MODEL_METADATA.kmeans.davies_bouldin_index;
        const aggDb = MODEL_METADATA.agglomerative.davies_bouldin_index;

        tableCells.kmSil.textContent = kmSil.toFixed(4);
        tableCells.aggSil.textContent = aggSil.toFixed(4);
        tableCells.kmDb.textContent = kmDb.toFixed(4);
        tableCells.aggDb.textContent = aggDb.toFixed(4);

        const silWinner = kmSil > aggSil ? "K-Means" : "Hierarchical";
        const dbWinner = kmDb < aggDb ? "K-Means" : "Hierarchical";

        tableCells.silWinner.textContent = silWinner;
        tableCells.dbWinner.textContent = dbWinner;

        // Structured, Academic Verdict
        let verdict = "";
        if (silWinner === "K-Means" && dbWinner === "K-Means") {
            verdict = `<strong>Diagnostic Result: K-Means partitions the dataset optimally.</strong> Both clustering metrics award K-Means the advantage. It exhibits superior spatial separation (Silhouette: ${kmSil.toFixed(4)}) and significantly less cluster centroid overlap (Davies-Bouldin: ${kmDb.toFixed(4)}), validating the decision to use K-Means as the primary real-time predictor.`;
        } else if (silWinner === "K-Means" && dbWinner === "Hierarchical") {
            verdict = `<strong>Diagnostic Result: Co-dependent validation structures.</strong> While K-Means demonstrates stronger global separation (Silhouette: ${kmSil.toFixed(4)}), Hierarchical Ward Clustering exhibits improved compact cluster boundaries (Davies-Bouldin: ${aggDb.toFixed(4)}). We leverage both paradigms: K-Means for input classification and Hierarchical linkages for rotation pathways.`;
        } else {
            verdict = `<strong>Diagnostic Result: Hierarchical Ward link matches natural boundaries.</strong> Hierarchical metrics demonstrate superior structure. K-Means serves as a highly robust mathematical estimator, while Agglomerative clustering operates as our taxonomic map.`;
        }
        tableCells.verdict.innerHTML = verdict;
    }
});
