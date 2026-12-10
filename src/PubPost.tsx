import React from 'react';

interface PublicationCardProps {
    id: number;
    image: string;
    imageWidth?: number;
    imageHeight?: number;
    stackedPanels?: boolean;
    imageViewBox?: string;
    imageMask?: { x: number; y: number; width: number; height: number };
    imageDescription?: string;
    title: string;
    author: string;
    description: string;
    paper: string;
    paperLabel?: string;
    code: string;
    slides?: string;
    summary?: string;
}

const publications: PublicationCardProps[] = [
    {
        id: 1,
        summary: 'What if we don\'t start diffusion generation by sampling from a Gaussian distribution, but instead move along a learned manifold to optimize desired properties?',
        image: './dist/publications/rnagenscape.png',
        imageWidth: 1200,
        imageHeight: 326,
        stackedPanels: true,
        title: 'RNAGenScape: Property-Guided, Optimized Generation of mRNA Sequences with Manifold Langevin Dynamics',
        author: 'Danqi Liao*, Chen Liu*, Xingzhi Sun*, Die Tang, Haochen Wang, Scott Elliot Youlten, Antonio J Giraldez, Smita Krishnaswamy',
        description: 'NeurIPS 2026 | Spotlight, Oral @ ICML GenBio 2025',
        paper: 'https://arxiv.org/abs/2510.24736',
        code: 'https://github.com/KrishnaswamyLab/RNAGenScape'
    },
    {
        id: 2,
        summary: 'Generate by geometry, not by data density. GAGA learns the Riemannian metric of a data manifold to generate samples, interpolate along geodesics, and transport distributions.',
        image: './dist/publications/gaga.png',
        imageWidth: 1200,
        imageHeight: 799,
        title: 'Geometry-Aware Generative Autoencoders for Warped Riemannian Metric Learning and Generative Modeling on Data Manifolds',
        author: 'Xingzhi Sun*, Danqi Liao*, Kincaid MacDonald, Yanlei Zhang, Guillaume Huguet, Guy Wolf, Ian Adelstein, Tim G. J. Rudner, Smita Krishnaswamy',
        description: 'AISTATS 2025 | ICML GRaM 2024',
        paper: 'https://arxiv.org/abs/2410.12779',
        code: 'https://github.com/KrishnaswamyLab/GeometryAwareGenerativeAutoencoder'
    },
    {
        id: 3,
        summary: 'Dispersion loss spreads out token embeddings that otherwise condense into narrow cones, improving small language models\' (s.t. Qwen3-0.6B) generalization without adding parameters.',
        image: './dist/publications/dispersion-loss.png',
        imageWidth: 2952,
        imageHeight: 714,
        imageViewBox: '0 0 720 714',
        imageMask: { x: 55, y: 0, width: 65, height: 80 },
        imageDescription: 'Dispersion loss pushes token embeddings apart on a sphere',
        title: 'Dispersion Loss Counteracts Embedding Condensation and Improves Generalization in Small Language Models',
        author: 'Chen Liu*, Xingzhi Sun*, Xi Xiao*, Alexandre Van Tassel*, Ke Xu, Kristof Reimann, Danqi Liao, Mark Gerstein, Tianyang Wang, Xiao Wang, Smita Krishnaswamy',
        description: 'ICML 2026',
        paper: 'https://arxiv.org/abs/2602.00217',
        code: 'https://github.com/KrishnaswamyLab/LM-Dispersion'
    },
    {
        id: 4,
        summary: 'DiffKillR tackles few-shot cell annotation in dense microscopy images by matching cells in diffeomorphism-invariant latent space and applying warping field transformations.',
        image: './dist/publications/diffkillr.png',
        imageWidth: 1200,
        imageHeight: 1172,
        title: 'DiffKillR: Killing and Recreating Diffeomorphisms for Cell Annotation in Dense Microscopy Images',
        author: 'Chen Liu*, Danqi Liao*, Alejandro Parada-Mayorga*, Alejandro Ribeiro, Marcello DiStasio, Smita Krishnaswamy',
        description: 'Oral @ ICASSP 2025',
        paper: 'https://arxiv.org/abs/2410.03058',
        code: 'https://github.com/KrishnaswamyLab/DiffKillR'
    },
    {
        id: 5,
        summary: 'Diffusion spectral entropy, defined based on diffusion geometry of the data, measures the structure of neural representations while remaining resilient to noise, helping track how representations evolve during training.',
        image: './dist/publications/dse-training.png',
        imageWidth: 1800,
        imageHeight: 1000,
        title: 'Assessing Neural Network Representations During Training Using Noise-resilient Diffusion Spectral Entropy',
        author: 'Danqi Liao*, Chen Liu*, Ben Christensen, Alexander Tong, Guillaume Huguet, Guy Wolf, Maximilian Nickel, Ian Adelstein, Smita Krishnaswamy',
        description: 'Oral @ CISS 2024 | ICML TAG-ML 2023',
        paper: 'https://arxiv.org/abs/2312.04823',
        code: 'https://github.com/ChenLiu-1996/DiffusionSpectralEntropy'
    },

    {
        id: 6,
        summary: 'ProtScape learns a protein representation organized by molecular structure and energy, supporting ensemble generation, transition paths, and energy-guided exploration.',
        image: './dist/publications/protscape.jpg',
        imageWidth: 1200,
        imageHeight: 675,
        imageViewBox: '75 80 1050 375',
        imageMask: { x: 380, y: 423, width: 700, height: 32 },
        imageDescription: 'ProtScape workflow: protein input, encoder, energy-organized latent representation, and decoder',
        title: 'ProtScape: A molecular structure and energy-aware representation for protein conformation generation',
        author: 'Siddharth Viswanath*, Xingzhi Sun*, Lucas Lee, Danqi Liao, Hiren Madhu, David R. Johnson, João Felipe Rocha, Egbert Castro, Jackson D. Grady, Michael Perlmutter, Dhananjay Bhaskar, Smita Krishnaswamy',
        description: 'LoG 2026 | MoML 2025',
        paper: 'https://arxiv.org/abs/2410.20317',
        code:  'https://github.com/KrishnaswamyLab/ProtSCAPE-Net'
    },
    {
        id: 7,
        summary: 'Neural FIM learns a continuous Fisher information metric from point-cloud data, enabling geometry-aware distances, geodesics, and single-cell trajectory inference.',
        image: './dist/publications/neural-fim.png',
        imageWidth: 521,
        imageHeight: 265,
        imageDescription: 'Paths on a sphere with and without the learned geometric metric',
        title: 'Neural FIM: Bridging Statistical Manifolds and Generative Modeling through Fisher Geometry',
        author: 'Yanlei Zhang, Guillaume Huguet, Edward De Brouwer, Danqi Liao, Oluwadamilola Fasina, Alexander Tong, Ricky T. Q. Chen, Guy Wolf, Maximilian Nickel, Ian Adelstein, Smita Krishnaswamy',
        description: 'TechRxiv preprint, 2025 | ICML 2023',
        paper: 'https://doi.org/10.36227/techrxiv.176105775.53383012/v1',
        code: 'https://github.com/KrishnaswamyLab/NeuralFIM'
    },
    {
        id: 8,
        summary: 'Supervised contrastive learning brings related sentences together and separates unrelated ones, improving sentence embeddings for similarity and transfer tasks.',
        image: './dist/publications/sentence-embeddings.png',
        imageWidth: 796,
        imageHeight: 401,
        title: 'Sentence Embeddings using Supervised Contrastive Learning',
        author: 'Danqi Liao',
        description: 'arXiv preprint, 2021',
        paper: 'https://arxiv.org/abs/2106.04791',
        code: 'https://github.com/Danqi7/584-final#sentence-embeddings-using-supervised-contrastive-learning'
    },
    {
        id: 9,
        summary: 'A selective function dynamically computes attention over frames to produce contextualized frame features, improving video action localization.',
        image: './dist/publications/masters-thesis.png',
        imageWidth: 1520,
        imageHeight: 564,
        title: 'Selective Feature Aggregation for Single Frame Supervised Temporal Action Localization',
        author: 'Danqi Liao',
        description: 'Master\'s thesis, 2022',
        paper: 'https://openreview.net/pdf?id=Gc1r5iq6iL-',
        code: ''
    },
    {
        id: 10,
        summary: 'High-dimensional data often exhibit rich geometric and topological structures that cannot be adequately captured by purely Euclidean assumptions. Geometry-Aware Modeling incorporates geometric priors into neural nets.',
        image: './dist/publications/doctoral-thesis.png',
        imageWidth: 1100,
        imageHeight: 756,
        imageDescription: 'Diffusion and manifold-constrained generation, illustrated with RNAGenScape',
        title: 'Geometry-Aware Representation Learning and Generative Modeling',
        author: 'Danqi Liao',
        description: 'Ph.D. thesis, 2026',
        paper: 'https://www.proquest.com/openview/d58754eab903255d8738fa1511ed6e1d/1?pq-origsite=gscholar&cbl=18750&diss=y',
        slides: 'https://drive.google.com/file/d/1qYzpw4qOGhToeNC4VK1UFcnpPXkDxnOL/view?usp=sharing',
        code: ''

    }
]

const PublicationCard: React.FC<PublicationCardProps> = ({ id, image, imageWidth, imageHeight, stackedPanels, imageViewBox, imageMask, imageDescription, title, author, description, paper, paperLabel = 'Paper', code, slides, summary }) => {
    return (
        <article className="publication-card" id={`publication-${id}`}>
            {image && (
                <a href={image} target="_blank" rel="noopener noreferrer"
                   className="publication-teaser" aria-label={`View figure for ${title}`}>
                    {imageViewBox ? (
                        <svg className="publication-detail-preview" viewBox={imageViewBox}
                             width={imageViewBox.split(' ')[2]} height={imageViewBox.split(' ')[3]}
                             role="img" aria-label={imageDescription} preserveAspectRatio="xMidYMid meet">
                            <image href={image} width={imageWidth} height={imageHeight} />
                            {imageMask && <rect {...imageMask} fill="white" />}
                        </svg>
                    ) : stackedPanels ? (
                        <div className="publication-stacked-panels">
                            {/* Reflow the two side-by-side panels without stretching or altering the source. */}
                            <div className="publication-panel publication-panel-left">
                                <img src={image} alt="Standard diffusion models" width={imageWidth} height={imageHeight}
                                     loading="lazy" decoding="async" />
                            </div>
                            <div className="publication-panel publication-panel-right">
                                <img src={image} alt="Manifold Langevin dynamics" width={imageWidth} height={imageHeight}
                                     loading="lazy" decoding="async" />
                            </div>
                        </div>
                    ) : (
                        <img src={image} alt={imageDescription || `Overview figure from ${title}`}
                             width={imageWidth} height={imageHeight} loading="lazy" decoding="async" />
                    )}
                </a>
            )}
            <div className='publication-details mb-1'>
                <h3>{title}</h3>
                <p className="publication-authors">{author}</p>

                <p className="italic">{description}</p>
                <div className="publication-links">
                    <a href={paper}>[{paperLabel}]</a>
                    {code.length > 0 && <a href={code}>[Code]</a>}
                    {slides && <a href={slides}>[Slides]</a>}
                </div>
                {summary && <p className="publication-summary">{summary}</p>}
            </div>
        </article>
    );
};

const PublicationList: React.FC = () => {
    return (
        <div className="publication-list" id="pub">
                {publications.map((publication) => (
                    <PublicationCard
                        key={publication.id}
                        id={publication.id}
                        image={publication.image}
                        imageWidth={publication.imageWidth}
                        imageHeight={publication.imageHeight}
                        stackedPanels={publication.stackedPanels}
                        imageViewBox={publication.imageViewBox}
                        imageMask={publication.imageMask}
                        imageDescription={publication.imageDescription}
                        title={publication.title}
                        author={publication.author}
                        description={publication.description}
                        paper={publication.paper}
                        paperLabel={publication.paperLabel}
                        code={publication.code}
                        slides={publication.slides}
                        summary={publication.summary}
                    />
                ))}
        </div>
    );
}

export default PublicationList;
