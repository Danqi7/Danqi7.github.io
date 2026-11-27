import React from 'react';

interface ProjectCardProps {
    id: number;
    image: string;
    title: string;
    author: string;
    description: string;
    paper: string;
    code: string;
}

const projects = [
    {
        key: 5,
        title: 'Nanomirrors',
        icon: './dist/nanomirrors.png',
        description: 'Minimal, readable PyTorch implementations of SOTA biological cell models with a unified API for inference, fine-tuning, and training.',
        code: 'https://github.com/windmirrorai/nanomirrors'
    },
    {
        key: 6,
        title: 'Nano-scGPT',
        description: 'The simplest PyTorch implementation of scGPT for single-cell embeddings and perturbation response prediction. Now part of Nanomirrors.',
        code: 'https://github.com/Danqi7/nano-scGPT',
        report: {
            href: 'https://newenglandcompbio.org/files/necb-2026-abstracts/A174.pdf',
            title: 'Do Perturbation Models Need to See the Perturbation? — NECB 2026'
        }
    },
    {
        key: 7,
        title: 'Perturb-Datasets',
        icon: './dist/huggingface.svg',
        description: 'Processed public perturbation datasets for training and evaluating cellular perturbation models. Scripts for automated preprocessing and standardization will be released soon.',
        code: 'https://huggingface.co/datasets/windmirror/perturb_datasets',
        linkLabel: 'Dataset'
    },
    {
        key: 1,
        image: './sent-embed.png',
        title: 'TorchDR',
        icon: './dist/torchdr.png',
        author: 'Danqi Liao',
        description: 'Contributor to TorchDR, an open-source library for dimensionality reduction (DR) built on PyTorch.',
        paper: '',
        code: 'https://github.com/TorchDR/TorchDR'
    },
    {
        key: 2,
        image: './sent-embed.png',
        title: 'Attention Mechanism on GPU',
        author: 'Danqi Liao',
        description: 'My CUDA C implementation of the forward pass for standard attention and FlashAttention.',
        paper: '',
        code: 'https://github.com/Danqi7/flash-attention-cuda'
    },
    {
        key: 3,
        image: './sent-embed.png',
        title: 'Peer-to-Peer Proxy Network',
        author: 'Danqi Liao',
        description: 'A P2P proxy network that aims to protect user privacy and hide online identities by randomly forwarding network requests.',
        paper: '',
        code: 'https://github.com/Danqi7/p2p_proxy'
    },
    {
        key: 4,
        image: './selective-tal.png',
        title: 'Kademlia Distributed Hash Table',
        author: 'Danqi Liao',
        description: 'My implementation of Kademlia DHT, a distributed hash table for decentralized peer-to-peer computer networks.',
        paper: '',
        code: 'https://github.com/Danqi7/kademlia_DHT'
    }
]

const ProjectList: React.FC = () => (
    <div>
        <div className="project-list">
            {projects.map((project) => (
                <article key={project.key}>
                    <h3>
                        <a className="project-name-link" href={project.code}>
                            {project.icon && <img className="project-brand-icon" src={project.icon} alt="" width="20" height="20" />}
                            {project.title}
                        </a>
                    </h3>
                    <p>{project.description}</p>
                    <div className="project-links">
                        <a href={project.code}>[{project.linkLabel || 'Code'}]</a>
                        {project.report && (
                            <a href={project.report.href} title={project.report.title}
                               aria-label={`Report: ${project.report.title}`}>[Report]</a>
                        )}
                    </div>
                </article>
            ))}
        </div>
    </div>
);

export default ProjectList;
