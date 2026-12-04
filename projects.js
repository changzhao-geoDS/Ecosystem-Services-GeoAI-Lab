// ============================================
// Research themes and projects
// ============================================
// The Research and Projects tabs are built from this file.
//
// To add a project, copy one entry in PROJECTS and edit it:
//   - id:        short unique name, used in shareable links (#projects/<id>)
//   - status:    'published' (shows figures and links) or 'ongoing' (text only)
//   - theme:     one of the THEMES ids below
//   - methods:   one or more of the METHODS names below (used by the filters)
//   - figures:   web-sized images in img/Projects/<id>/ (published projects only)
//   - publications / links: only add links that already exist

const THEMES = [
    {
        id: 'es',
        icon: '🌿',
        name: 'Ecosystem Services & Well-being',
        text: 'Measuring how people benefit from nature, from recreation and pollination to the community effects of land-use change, using social media, imagery, and economic data.',
    },
    {
        id: 'soil',
        icon: '🌱',
        name: 'Soil Health & Carbon',
        text: 'Mapping soil organic carbon and dynamic soil properties with geospatial foundation models, spectroscopy, and field campaigns to support climate-smart land management.',
    },
    {
        id: 'ag',
        icon: '🛰️',
        name: 'Agricultural Monitoring',
        text: 'Tracking conservation practices and crop health across farms and fields with satellite and drone time series and spatiotemporal deep learning.',
    },
    {
        id: 'bio',
        icon: '🌳',
        name: 'Biodiversity, Invasions & Trees',
        text: 'Mapping invasive species, urban trees, and multi-species biodiversity with explainable AI and object detection on Earth observation data.',
    },
];

const METHODS = [
    'Vision–Language Models',
    'Geospatial Foundation Models',
    'Spatiotemporal Deep Learning',
    'Explainable AI',
    'Object Detection',
    'Spectroscopy',
    'Econometrics',
];

const PROJECTS = [
    // ---------------- Published ----------------
    {
        id: 'ces-clip',
        status: 'published',
        theme: 'es',
        methods: ['Vision–Language Models'],
        tags: ['Social media imagery'],
        title: 'Mapping Cultural Ecosystem Services Using Social Media and Foundation Models',
        team: ['Hao-Yu Liao', 'Chang Zhao', 'Jiayi Song', 'Haojie Cao'],
        summary:
            'Using geotagged social media photos and vision–language models to map where people engage with nature across Florida, with only 120 labeled images.',
        description: [
            'Geotagged social media photos record where people actually interact with nature, a realized flow of cultural ecosystem services (CES). Their open-world content is hard to classify automatically: supervised models need large labeled datasets and generalize poorly, while unsupervised methods require post-hoc interpretation.',
            'We built a label-efficient framework around the open-source CLIP vision–language model that classifies and maps 12 CES flows across Florida from only 120 labeled images. After benchmarking five CLIP variants and three prompt strategies, mixed class-specific prompts reached 97% accuracy on closed-set classification. To filter out unrelated photos, a hybrid pipeline pairing a lightweight binary classifier with zero-shot CLIP achieved 88% accuracy (macro F1 = 0.88). A companion study tested one-shot in-context learning with multimodal large language models.',
            'Statewide maps reveal consistent hotspots for outdoor recreation, wildlife viewing, and landscape aesthetics along the coast and in major inland greenspaces, extending well beyond formal parks into urban greenspaces and working lands. Both sets of results can be explored as interactive web maps.',
        ],
        figures: [
            {
                src: 'img/Projects/ces-clip/ces-flow-framework.jpg',
                caption: 'Classifying geotagged photos into CES flows and mapping them across Florida',
            },
        ],
        publications: [
            {
                label: 'Mapping Cultural Ecosystem Service Flows from Social Media Imagery with Vision–Language Models: A Zero-Shot CLIP Framework',
                venue: 'EcoEvoRxiv preprint',
                url: 'https://doi.org/10.32942/X29S8C',
            },
            {
                label: 'Mapping Cultural Ecosystem Services Using One-Shot In-Context Learning with Multimodal Large Language Models',
                venue: 'ACM SIGSPATIAL 2025',
                url: 'https://doi.org/10.1145/3748636.3764178',
            },
        ],
        links: [
            { type: 'app', label: 'Florida CES Flow Explorer', url: 'https://es-geoai.rc.ufl.edu/FL-CES-Flows-CLIP/' },
            { type: 'app', label: 'AgroES Cultural ES Map', url: 'https://es-geoai.rc.ufl.edu/agroes-ces/' },
            { type: 'code', label: 'GitHub', url: 'https://github.com/Ecosystem-Services-GeoAI/FL-CES-Flows-CLIP' },
        ],
    },
    {
        id: 'urban-trees',
        status: 'published',
        theme: 'bio',
        methods: ['Object Detection'],
        tags: ['High-resolution imagery'],
        title: 'Urban Tree Mapping',
        team: ['Hao-Yu Liao', 'Ashley Hays'],
        summary:
            'AI pipelines that detect individual urban trees from high-resolution imagery for city-scale tree inventories and ecosystem accounting.',
        description: [
            'Urban trees provide many ecosystem services, yet most cities lack up-to-date inventories of individual trees. This project builds end-to-end AI pipelines that detect individual trees from high-resolution Earth observation imagery and derive structural attributes such as tree density and canopy cover.',
            'Combining AI-driven detection with spatial analysis makes tree mapping repeatable at city scale, supporting urban ecosystem accounting and ecosystem services assessment. Results for Miami can be explored in the Miami Tree Canopy Explorer.',
        ],
        figures: [
            {
                src: 'img/Projects/urban-trees/tree-detection.jpg',
                caption: 'Tree density and canopy cover maps, with tree counts and carbon by species',
            },
        ],
        publications: [
            {
                label: 'Data-Driven Earth Observation for Disaster Management: From Theory to Practical Applications (book chapter)',
                venue: 'Elsevier, 2026',
                url: 'https://www.sciencedirect.com/science/book/9780443338038',
            },
        ],
        links: [{ type: 'app', label: 'Miami Tree Canopy Explorer', url: 'https://es-geoai.rc.ufl.edu/agroes-miami-tree/' }],
    },
    {
        id: 'foundationsoil',
        status: 'published',
        theme: 'soil',
        methods: ['Geospatial Foundation Models'],
        tags: ['Digital soil mapping'],
        title: 'FoundationSoil: A GeoAI Framework for Mapping Soil Organic Carbon Stocks Using Geospatial Foundation Models',
        team: ['Jiayi Song', 'Chang Zhao'],
        summary:
            'Fusing geospatial foundation model embeddings with soil-forming factors to map soil organic carbon across Florida’s grazing lands.',
        description: [
            'Soil organic carbon (SOC) is a key indicator of soil health, agricultural sustainability, and climate regulation, and high-resolution SOC maps support land management and payment for ecosystem services. Machine learning has improved digital soil mapping, but supervised models struggle when SOC samples are sparse and unevenly distributed.',
            'Geospatial foundation models (GFMs), pretrained on large volumes of Earth observation data with self-supervised learning, provide general-purpose representations that adapt to new tasks with few labels. FoundationSoil is a hybrid framework that fuses GFM embeddings with static and dynamic soil-forming covariates to predict SOC stocks across Florida’s grazing lands. The project asks:',
            [
                'whether different GFMs improve SOC prediction under limited sampling, across spatial and temporal scales;',
                'how scale affects model validation and the assessment of SOC stocks; and',
                'whether aligning GFM embeddings with site-specific environmental covariates, through unsupervised learning, makes them more ecologically and pedologically meaningful.',
            ],
        ],
        figures: [
            {
                src: 'img/Projects/foundationsoil/foundationsoil-framework.jpg',
                caption: 'FoundationSoil framework: self-supervised pre-training and supervised fine-tuning',
            },
            {
                src: 'img/Projects/foundationsoil/foundationsoil-sigspatial.jpg',
                caption: 'Presenting FoundationSoil at ACM SIGSPATIAL',
            },
        ],
        publications: [
            {
                label: 'FoundationSoil: Enhancing Soil Organic Carbon Mapping Using a Multi-Temporal Geospatial Foundation Model',
                venue: 'ACM SIGSPATIAL 2025',
                url: 'https://doi.org/10.1145/3748636.3764177',
            },
            {
                label: 'Spatiotemporal controls on soil organic carbon stocks in subtropical grazing lands: An uncertainty-aware digital soil mapping approach',
                venue: 'Geoderma, 2026',
                url: 'https://doi.org/10.1016/j.geoderma.2026.118004',
            },
            {
                label: 'Conference abstract',
                venue: 'AGU Fall Meeting 2025',
                url: 'https://ui.adsabs.harvard.edu/abs/2025AGUFMGC31H0769S/abstract',
            },
        ],
        links: [
            { type: 'app', label: 'Grazing Land SOC Explorer', url: 'https://es-geoai.rc.ufl.edu/agroes-grazing-soc/' },
            { type: 'data', label: 'Zenodo Dataset', url: 'https://zenodo.org/records/22000721' },
            { type: 'code', label: 'GitHub', url: 'https://github.com/Ecosystem-Services-GeoAI/florida-grazing-soc-qrf' },
            {
                type: 'post',
                label: 'LinkedIn Post',
                url: 'https://www.linkedin.com/posts/chang-zhao-78160254_zhao-et-al-2026-activity-7498216243779330048-s3nL',
            },
        ],
    },
    {
        id: 'opuntia',
        status: 'published',
        theme: 'bio',
        methods: ['Explainable AI'],
        tags: ['Sentinel-2 time series'],
        title: 'Mapping Invasive Opuntia stricta in Kenya’s Drylands Using Explainable Machine Learning',
        team: ['Jiayi Song', 'Chang Zhao', 'Hao-Yu Liao'],
        summary:
            'An explainable machine learning model maps the invasive cactus Opuntia stricta at 10 m across Laikipia County, Kenya.',
        description: [
            'Opuntia stricta is a widespread invasive cactus that degrades dryland ecosystems and threatens pastoral livelihoods. Managing it requires accurate, high-resolution distribution maps, but its spectral similarity to native vegetation makes it hard to detect from satellites.',
            'We developed an interpretable Random Forest model, explained with SHAP, that maps Opuntia stricta and co-occurring land cover at 10 m across the arid and semi-arid lands of Laikipia County. The model combines monthly Sentinel-2 imagery with climate, topographic, landscape, and human-activity variables, trained on field surveys supplemented by labels from Google Maps and Street View. Under multi-scale spatial blocking, the multi-temporal model reached an F1-score of 0.92 for Opuntia on spatial validation and 0.85 on an independent test set, well above single-month models.',
            'SHAP identified July precipitation, population density, and nighttime land surface temperature as top predictors, linking invasion patterns to climate seasonality and human activity. Hotspots concentrate near Dol-Dol and in degraded group ranches, with lower levels on private ranches and conservancies.',
        ],
        figures: [
            {
                src: 'img/Projects/opuntia/opuntia-map.jpg',
                caption: 'Predicted distribution of Opuntia stricta and land cover in Laikipia County, Kenya',
            },
            {
                src: 'img/Projects/opuntia/opuntia-workflow.jpg',
                caption: 'Workflow: Earth observation covariates, data annotation, and modeling with SHAP',
            },
            {
                src: 'img/Projects/opuntia/opuntia-symposium.jpg',
                caption: 'Presenting the work at the UF Invasion Science Institute symposium',
            },
        ],
        publications: [
            {
                label: 'Mapping invasive Opuntia stricta in Kenya’s Drylands using explainable machine learning with time-series remote sensing and geographic context',
                venue: 'International Journal of Applied Earth Observation and Geoinformation, 2025',
                url: 'https://doi.org/10.1016/j.jag.2025.104867',
            },
        ],
        links: [
            { type: 'code', label: 'GitHub', url: 'https://github.com/Ecosystem-Services-GeoAI/Opuntia-Stricta-Mapping-Laikipia-Kenya' },
            {
                type: 'post',
                label: 'LinkedIn Post',
                url: 'https://www.linkedin.com/posts/chang-zhao-78160254_song-et-al-2025-activity-7376032711687290880-2vwB',
            },
            {
                type: 'doc',
                label: 'Symposium Agenda',
                url: 'https://invasionscience.ufl.edu/wp-content/uploads/2026/03/ISI-Reshaping-Nature-Symposium-Agenda-2026-Print.pdf',
            },
        ],
    },

    // ---------------- Ongoing (description only) ----------------
    {
        id: 'winter-cover-crops',
        status: 'ongoing',
        theme: 'ag',
        methods: ['Spatiotemporal Deep Learning'],
        tags: ['PlanetScope time series'],
        title: 'Field-Scale Winter Cover Crop Mapping with Spatiotemporal Deep Learning',
        team: ['Izhar Ahmad', 'Ashley Hays', 'Jiayi Song', 'Hao-Yu Liao'],
        summary:
            'Spatiotemporal deep learning on PlanetScope time series to map winter cover crops field by field across northern Florida.',
        description: [
            'Winter cover crops protect soil between cash-crop seasons, reduce nutrient losses, improve water quality, and build soil carbon. As conservation programs expand adoption, planners need reliable field-scale data on where cover crops are grown. Field surveys are hard to scale, and remote sensing methods based on greenness thresholds or seasonal summaries often confuse cover crops with weeds, pasture, and other winter vegetation.',
            'We are developing a multiclass deep learning framework that maps winter cover crops across 42 counties in northern Florida using 3 m PlanetScope time series and field observations from 2,456 USDA crop sequence boundaries. Four architectures (DNN, 3D CNN, U-TAE, and ConvLSTM) reached 81–83% overall accuracy under spatially blocked validation, and ConvLSTM was selected for its stable performance and spatially coherent predictions. The resulting wall-to-wall maps provide field-scale estimates of cover crop occurrence and acreage to support conservation planning.',
        ],
    },
    {
        id: 'peanut-white-mold',
        status: 'ongoing',
        theme: 'ag',
        methods: ['Spatiotemporal Deep Learning'],
        tags: ['UAV multispectral imagery'],
        title: 'Quantifying Peanut White Mold Severity from UAV Time-Series Imagery',
        team: ['Izhar Ahmad', 'Yu Xin'],
        summary:
            'Measuring peanut white mold severity from multispectral drone time series with spatiotemporal deep learning instead of manual scouting.',
        description: [
            'White mold, caused by Sclerotium rolfsii, is a major yield-limiting disease of peanut in the Southeastern United States. Assessing it still relies on manual field scouting, which is slow, subjective, and hard to scale for breeding programs and precision disease management.',
            'This project tests whether multi-date UAV imagery and spatiotemporal deep learning can quantify white mold severity objectively. In field trials at UF’s Plant Science Research and Education Unit, covering 10 standard cultivars and 109 accessions from the USDA peanut mini-core collection, five multispectral UAV flights were flown over the season. We compare Random Forest models built on spectral, vegetation-index, and texture features with a multi-temporal 3D CNN and a self-supervised masked autoencoder.',
            'Temporal information proved essential: multi-temporal models clearly outperformed single-date ones (R² ≈ 0.60 vs. 0.46), and the 3D CNN matched the best feature-engineered model without hand-crafted features, pointing toward scalable, high-throughput disease phenotyping.',
        ],
    },
    {
        id: 'biodiversity-geoai',
        status: 'ongoing',
        theme: 'bio',
        methods: ['Explainable AI'],
        tags: ['Citizen science'],
        title: 'Mapping Biodiversity Using Explainable GeoAI with Citizen Science and Earth Observation Data',
        team: ['Jiayi Song', 'Chang Zhao'],
        summary:
            'Testing whether explainable GeoAI can map many species at once from citizen science and Earth observation data.',
        description: [
            'Biodiversity underpins ecosystem functioning and the services people receive, from pollination and pest regulation to recreation and education. Frameworks such as CICES, IPBES, and SEEA Ecosystem Accounting increasingly call for spatially explicit biodiversity maps that show where biodiversity supports ecosystem condition and service supply.',
            'Species distribution models link species occurrences to environmental predictors, but scaling them from single species to high-resolution, broad-extent maps of whole communities remains difficult. Deep learning can capture complex species–environment relationships, yet it needs large training sets, while ecological data are often sparse, spatially biased, and uneven across taxa.',
            'This project evaluates whether emerging GeoAI approaches, combining citizen science observations with Earth observation data, can improve multi-species distribution modeling while keeping results ecologically interpretable.',
        ],
    },
    {
        id: 'pollination-vlm',
        status: 'ongoing',
        theme: 'es',
        methods: ['Vision–Language Models'],
        tags: ['InVEST'],
        title: 'Leveraging Large Vision–Language Models for Pollination Service Assessments',
        team: ['Jiayi Song', 'Chang Zhao', 'Luca Pishos'],
        summary:
            'Fine-tuning vision–language models as expert-like assessors of wild bee habitat to map pollination services at high resolution.',
        description: [
            'Pollination supports crop yields, wild plant reproduction, and biodiversity, yet the contribution of wild bees is often underestimated and increasingly threatened by habitat loss, climate change, and invasive species. Expert-based models such as InVEST estimate pollination supply from land cover categories and expert scores, which miss fine-scale differences in habitat.',
            'This project will fine-tune large vision–language models as expert-like habitat assessors, drawing on Earth observation and street-view imagery, environmental variables, ecological literature, and expert-labeled suitability scores. We will evaluate how well they rate nesting suitability and floral resources, use them within InVEST to map pollination supply at high resolution, and examine whether their explanations point to ecologically meaningful factors.',
        ],
    },
    {
        id: 'solar-hedonics',
        status: 'ongoing',
        theme: 'es',
        methods: ['Econometrics'],
        tags: ['Hedonic pricing'],
        title: 'Evaluating the Externalities of Solar Farm Development Using a Hedonic Pricing Framework',
        team: ['Luran Dong'],
        summary:
            'Estimating how solar farm development affects nearby home values through proximity, visibility, and land cover change.',
        description: [
            'This study maps solar farm footprints, dates their construction, identifies the land cover each farm replaced, and generates viewsheds showing where farms are visible. It also tracks land conversion from greenfield to residential development.',
            'Using these spatial measures in a hedonic pricing framework, the analysis estimates how proximity, visibility, and land cover change associated with solar development are reflected in housing prices.',
        ],
    },
    {
        id: 'fl-soil-health',
        status: 'ongoing',
        theme: 'soil',
        methods: ['Spectroscopy'],
        tags: ['Field sampling'],
        title: 'Decadal Changes in Carbon and Dynamic Soil Properties in Florida (FLSoilHealth)',
        team: ['Sotirios Kechagias'],
        summary:
            'Building a decadal soil database and AI workflow to track and predict changes in soil carbon across Florida.',
        description: [
            'Traditional space-for-time approaches cannot capture how soils change over decades under climate change. Using Florida as a model system, this project combines historical soil survey data with new sampling campaigns to build a decadal database of soil carbon and other dynamic soil properties.',
            'Mid-infrared spectroscopy and a new artificial intelligence workflow will characterize soil carbon sequestration and soil health indicators across the state. The goal is high-resolution predictive tools and maps that guide sustainable land management and water conservation under warming, sea-level rise, and land-use change.',
        ],
    },
];

// ---------------- Interactive web maps ----------------
// Cards in the "Interactive Web Maps" section of the Projects tab.
// Each card opens the tool in a new tab. Optional: add `image` (a screenshot
// in img/Projects/web-tools/) to show it instead of the illustrated header.
const WEB_TOOLS = [
    {
        title: 'Florida CES Flow Explorer',
        url: 'https://es-geoai.rc.ufl.edu/FL-CES-Flows-CLIP/',
        theme: 'es',
        icon: '📸',
        project: 'ces-clip',
        text: 'See where people experience nature across Florida, mapped from about 590,000 geotagged Flickr photos sorted into 12 cultural ecosystem service categories by CLIP.',
    },
    {
        title: 'AgroES Cultural Ecosystem Services',
        url: 'https://es-geoai.rc.ufl.edu/agroes-ces/',
        theme: 'es',
        icon: '🏞️',
        project: 'ces-clip',
        text: 'Explore 12 recreational and experiential activities, from hiking to wildlife viewing, across Florida’s county subdivisions, predicted with a multimodal large language model.',
    },
    {
        title: 'Grazing Land SOC Explorer',
        url: 'https://es-geoai.rc.ufl.edu/agroes-grazing-soc/',
        theme: 'soil',
        icon: '🌱',
        project: 'foundationsoil',
        image: 'img/Projects/web-tools/grazing-soc.jpg',
        text: 'Compare side-by-side 30 m maps of topsoil soil organic carbon stocks and their uncertainty across Florida’s grazing lands.',
    },
    {
        title: 'Miami Tree Canopy Explorer',
        url: 'https://es-geoai.rc.ufl.edu/agroes-miami-tree/',
        theme: 'bio',
        icon: '🌳',
        project: 'urban-trees',
        text: 'Browse Miami’s urban tree canopy, mapped from high-resolution imagery with AI tree detection.',
    },
];
