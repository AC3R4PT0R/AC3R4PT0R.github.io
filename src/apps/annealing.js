export default {
    id: 'annealing',
    label: 'ANNEALING',
    name: 'SIMULATED_ANNEALING.EXE',

    icon: `
        <path d="M1 1H16V16H1Z"
              fill="none"
              stroke="currentColor"/>
        <path d="M3 4L6 9L9 6L12 12L15 14"
              fill="none"
              stroke="currentColor"/>
    `,

    width: 1400,
    height: 900,

    render: () => `
        <iframe
            src="./projects/annealing-lab/index.html"
            title="Simulated Annealing Research"
            style="
                display: block;
                width: 100%;
                height: 100%;
                border: none;
            "
        ></iframe>
    `,

    mount: (w) => {
        const body = w.querySelector('.window-body');

        body.style.padding = '0';
        body.style.overflow = 'hidden';
    }
};