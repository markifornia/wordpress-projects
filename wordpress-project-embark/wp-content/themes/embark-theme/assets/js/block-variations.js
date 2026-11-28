
wp.domReady(function () {
    wp.blocks.registerBlockVariation('core/group', {
        name: 'embark-info-box',
        title: 'Embark Info Box',
        description: 'A reusable container for important information.',
        icon: 'info',

        attributes: {
            className: 'embark-info-box',
            backgroundColor: 'pale-pink',
            textColor: 'foreground',

            style: {
                border: {
                    radius: '16px'
                },
                spacing: {
                    padding: {
                        top: 'var:preset|spacing|lg',
                        bottom: 'var:preset|spacing|lg',
                        left: 'var:preset|spacing|lg',
                        right: 'var:preset|spacing|lg'
                    }
                },
                shadow: 'var:preset|shadow|subtle'
            },

            layout: {
                type: 'constrained'
            }
        },

        innerBlocks: [
            [
                'core/heading',
                {
                    level: 3,
                    content: 'Important Information'
                }
            ],
            [
                'core/paragraph',
                {
                    content: 'Add your important information here.'
                }
            ]
        ],

        scope: ['inserter'],

        isActive: function (blockAttributes) {
            return (blockAttributes.className || '')
                .split(/\s+/)
                .includes('embark-info-box');
        }
    });
});
