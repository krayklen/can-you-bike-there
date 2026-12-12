// Lab 7: Write your geographic story here.
// Configuration structure inspired by https://github.com/mapbox/storytelling
var config = {
    accessToken: 'pk.eyJ1Ijoia3JheWtsZW4iLCJhIjoiY211d3l5bHNxMDNqeDJ3cTRlaWpqYWphNiJ9.F0hlZBZsAKWFNujWjWOSpg', // Use your own public pk. token.
    style: 'mapbox://styles/mapbox/light-v11',
    theme: 'light', // light or dark
    showMarkers: false,
    markerColor: '#147d72',
    transitionDuration: 2000, // Milliseconds; try 4000 for a slower flight.
    title: 'Can You Bike There?',
    subtitle: 'Are the cities and parks in Seattle well-connected by accessible bike infrastructure?',
    byline: 'By Paxton White · GEOG 458',
    footer: 'Data: Seattle Department of Transportation (existing bike facilities, Bike+ Network, multi-use trails, bicycle racks); City of Seattle (business licenses, park boundaries, neighborhood boundaries). Analysis in QGIS; distances in US survey feet. Photos by SDOT. See <a href="https://github.com/krayklen/can-you-bike-there/blob/main/README.md">README</a> for more information.',
    // Chapters control the camera, visible layers, and optional charts.
    chapters: [
        {
            id: 'intro',
            label: 'Intro',
            alignment: 'left', // left, right, center, or full
            title: 'Can You Bike There?',
            image: '', // Optional local path, e.g. ./images/context.jpg
            imageAlt: '', // Describe the image when you add one.
            description: 'While you can bike almost anywhere in Seattle, not every bike route is made equal.' +
                ' Bike lanes and the infrastructure around local businesses and parks can make a difference on people\'s decision to get on their bike and ride there.',
            location: {
                center: [-122.335, 47.625], // [longitude, latitude]
                zoom: 10.6,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo', // flyTo, easeTo, or jumpTo (Step 2)
            onChapterEnter: [{ layer: 'all-bike-lanes', opacity: 0.6 }],
            onChapterExit: [{ layer: 'all-bike-lanes', opacity: 0 }]
        },


        {
            id: 'network',
            label: 'Bike Network',
            alignment: 'left',
            title: 'Different Types of Bike Lanes',
            image: '',
            imageAlt: '',
            description: 'Each type of bike lane offers a different amount of protection from the cars around them.' +
                ' These differences can impact the confidence of the rider and if they choose to bike somewhere or not.' +
                ' Use the arrows to explore the different bike lanes found in Seattle.',
            location: {
                center: [-122.3321, 47.6062],
                zoom: 11,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',

            slides: [
                {
                    title: 'Protected Bike Lanes',
                    image: 'images/protected-bike-lane.jpg',
                    imageAlt: 'A physically separated bicycle lane',
                    description: 'Protected bike lanes provide a physical barrier between the rider and the cars.',
                    layer: 'protected-bike-lanes'
                },
                {
                    title: 'Multi-use Trails',
                    image: 'images/multi-use-trail.jpg',
                    imageAlt: 'A trail shared by cyclists and pedestrians',
                    description: 'Multi-use trails provide an area fully separate from cars accessible by any non-motorist.',
                    layer: 'multi-use-trails'
                },
                {
                    title: 'Off-Street Bicycle Facilities',
                    image: 'images/off-street-facility.jpg',
                    imageAlt: 'A bicycle facility outside the roadway',
                    description: 'Off-street bicycle facilities are the connections between various bike infrastructure.',
                    layer: 'off-street'
                },
                {
                    title: 'Neighborhood Greenways',
                    image: 'images/neighborhood-greenway.jpg',
                    imageAlt: 'A traffic-calmed residential street',
                    description: 'Neighborhood greenways are areas down suburban residential streets which are quiet roads with slow moving traffic.',
                    layer: 'greenways'
                },
                {
                    title: 'Buffered Bike Lanes',
                    image: 'images/buffered-bike-lane.jpg',
                    imageAlt: 'A bicycle lane with a painted buffer',
                    description: 'Buffered bike lanes have a minimum of 3 feet of painted extra space between the bike lane and the road.',
                    layer: 'buffered-bike-lanes'
                },
                {
                    title: 'Painted Bike Lanes',
                    image: 'images/painted-bike-lane.jpg',
                    imageAlt: 'A conventional painted bicycle lane',
                    description: 'Painted bike lanes are well... painted lanes which help drivers identify a bike lane easier.',
                    layer: 'painted-bike-lanes'
                },
                {
                    title: 'Climbing Lanes',
                    image: 'images/climbing-lane.jpg',
                    imageAlt: 'An uphill bicycle lane',
                    description: 'Climbing lanes are bike lanes added to give bikers extra space when climbing a hill.',
                    layer: 'climbing-lanes'
                },
                {
                    title: 'Sharrows',
                    image: 'images/sharrow.jpg',
                    imageAlt: 'A shared lane bicycle marking',
                    description: 'Sharrows are what they call the markings which indicate that the road is a shared space.',
                    layer: 'sharrows'
                }
            ],

            onChapterEnter: [
                { layer: 'all-bike-lanes', opacity: 0.3, duration: 800 }
            ],

            onChapterExit: [
                { layer: 'all-bike-lanes', opacity: 0, duration: 800 },
                { layer: 'protected-bike-lanes', opacity: 0, duration: 800 },
                { layer: 'multi-use-trails', opacity: 0, duration: 800 },
                { layer: 'off-street', opacity: 0, duration: 800 },
                { layer: 'greenways', opacity: 0, duration: 800 },
                { layer: 'buffered-bike-lanes', opacity: 0, duration: 800 },
                { layer: 'painted-bike-lanes', opacity: 0, duration: 800 },
                { layer: 'climbing-lanes', opacity: 0, duration: 800 },
                { layer: 'sharrows', opacity: 0, duration: 800 }
            ]
        },
        {
            "id": "bike-plus",
            "label": "Bike+",
            "alignment": "left",
            "title": "How to Determine an Accessible Route",
            "description": "Below, Seattle's Bike+ Network has been used to determine what an accessible bike path is. The Bike+ Network was created by SDOT to identify their bike paths which follow AAA standards.",
            "location": {
                "center": [
                    -122.335,
                    47.625
                ],
                "zoom": 10.6,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                }
            ]
        },
        {
            "id": "parking",
            "label": "Parking",
            "alignment": "right",
            "title": "Where can you lock your bike?",
            "description": "When you reach your destination, where are you going to park your bike? Below the data was analyzed using SDOT\'s bicycle rack dataset. This means bike racks owned and maintained by private businesses or other institutions weren't included in the analysis.",
            "location": {
                "center": [
                    -122.335,
                    47.615
                ],
                "zoom": 11.2,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0,
                    "duration": 500
                }
            ]
        },
        {
            "id": "method",
            "label": "Method",
            "alignment": "left",
            "title": "How do we measure accessibility?",
            "description": "Each business point and park polygon was assigned the shortest straight-line distance to an existing Bike+ route and a recorded rack in QGIS (EPSG:2926, US survey feet). The rack threshold was defined by Seattle's recommendation for bike racks to be within 50ft of a business, and the network distance was decided based on how many streets away a business could be from the network, with 100ft being on the same street.",
            "location": {
                "center": [
                    -122.335,
                    47.625
                ],
                "zoom": 10.6,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "legend": true,
            "thresholds": true
        },
        {
            "id": "citywide",
            "label": "Results",
            "alignment": "left",
            "title": "How accessible are Seattle’s businesses?",
            "description": "Of 8,514 evaluated business locations, 3,388 (39.8%) are within 500 feet of both the existing Bike+ Network and recorded parking. The other 5,126 (60.2%) fall into the Limited tier. Only 139 meet the strictest thresholds. The business locations used were based on their business license with the city and chosen based on if they were in the categories Food and Drink, Groceries, Shopping, or Entertainment and Recreation.",
            "location": {
                "center": [
                    -122.335,
                    47.625
                ],
                "zoom": 10.6,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "charts": [
                {
                    "label": "All evaluated businesses",
                    "counts": [
                        139,
                        1058,
                        2191,
                        5126
                    ]
                }
            ],
            "legend": true
        },
        {
            "id": "categories",
            "label": "Destinations",
            "alignment": "right",
            "title": "Where are you going?",
            "description": "It can be found that going and grabbing a bite of food is the most accessible by bike. Suprisingly grocery shopping has the smallest excellent score despite being an essential part of daily life.",
            "location": {
                "center": [
                    -122.335,
                    47.625
                ],
                "zoom": 10.6,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "charts": [
                {
                    "label": "Food and Drink",
                    "counts": [
                        88,
                        537,
                        958,
                        1512
                    ]
                },
                {
                    "label": "Groceries",
                    "counts": [
                        4,
                        79,
                        199,
                        386
                    ]
                },
                {
                    "label": "Shopping",
                    "counts": [
                        36,
                        362,
                        799,
                        2500
                    ]
                },
                {
                    "label": "Entertainment and Recreation",
                    "counts": [
                        11,
                        80,
                        235,
                        728
                    ]
                }
            ],
            "legend": true
        },
        {
            id: 'neighborhood-intro',
            label: 'Neighborhoods',
            alignment: 'left',
            title: 'Exploring Seattle\'s Neighborhoods',
            description: 'While Seattle overall has a well-developed accessible bike network, a lot of the heavy lifting is done by the density of the downtown area. Next we are going to look at some of the most accessible neighborhoods in the city. Aswell as look at an example of one which lacks adequate bike infrastructure.\n\nClick on a business to see it\'s details.',
            location: {
                center: [-122.335, 47.625],
                zoom: 10.6,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [
                { layer: 'neighborhoods', opacity: 0.8, duration: 500 },
                { layer: 'bike-plus-network', opacity: 0.85, duration: 500 },
                { layer: 'businesses', opacity: 0.85, duration: 500 }
            ],
            onChapterExit: [
                { layer: 'neighborhoods', opacity: 0, duration: 500 },
                { layer: 'bike-plus-network', opacity: 0, duration: 500 },
                { layer: 'businesses', opacity: 0, duration: 500 }
            ],
            legend: true
        },
        {
            "id": "pike-market",
            "label": "Pike-Market",
            "alignment": "left",
            "title": "Pike-Market",
            "description": "Every single evaluated business in Pike Place made the threshold. This is likely due to the close proximity of the many bike racks located downtown, but doesn't necessarily reflect the overall accessibility of the area due to the large hill it sits on above the waterfront.",
            "location": {
                "center": [
                    -122.3415,
                    47.6095
                ],
                "zoom": 14.6,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0.55,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "charts": [
                {
                    "label": "Pike-Market",
                    "counts": [
                        4,
                        115,
                        163,
                        0
                    ]
                }
            ],
            "legend": true,
            "neighborhood": "Pike-Market"
        },
        {
            "id": "roosevelt",
            "label": "Roosevelt",
            "alignment": "right",
            "title": "Roosevelt",
            "description": "Among neighborhoods with at least 100 evaluated businesses, Roosevelt has the highest share rated Excellent or Good.",
            "location": {
                "center": [
                    -122.3175,
                    47.6755
                ],
                "zoom": 13.9,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0.55,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "charts": [
                {
                    "label": "Roosevelt",
                    "counts": [
                        16,
                        39,
                        20,
                        26
                    ]
                }
            ],
            "legend": true,
            "neighborhood": "Roosevelt"
        },
        {
            "id": "university-district",
            "label": "U District",
            "alignment": "left",
            "title": "U District",
            "description": "The University District has a high share of destinations meeting both 500-foot requirements. From my own experiences I definetly would agree that I usually have to get off the main path to reach my destination, making it relatively accessible by bike.",
            "location": {
                "center": [
                    -122.313,
                    47.662
                ],
                "zoom": 14,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0.55,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "charts": [
                {
                    "label": "University District",
                    "counts": [
                        5,
                        59,
                        118,
                        23
                    ]
                }
            ],
            "legend": true,
            "neighborhood": "University District"
        },
        {
            "id": "broadway",
            "label": "Capitol Hill",
            "alignment": "right",
            "title": "Capitol Hill",
            "description": "Broadway, or Capitol Hill, has a mix of accessibility tiers. Sitting atop a hill, this area presents a particular challenge for many cyclists, but with more and more e-bike usage, the hills become less of an obstacle.",
            "location": {
                "center": [
                    -122.321,
                    47.624
                ],
                "zoom": 13.8,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0.55,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "charts": [
                {
                    "label": "Broadway",
                    "counts": [
                        12,
                        77,
                        132,
                        265
                    ]
                }
            ],
            "legend": true,
            "neighborhood": "Broadway"
        },
        {
            "id": "ballard",
            "label": "Ballard",
            "alignment": "left",
            "title": "Ballard",
            "description": "Ballard illustrates a very different pattern, often thought of as a very walkable part of the city, ranks fairly poorly in terms of bike accessibility. This is likely due to the large off-trail network, the Burke-Gilman Trail, turning into buffered lane and then a sharrow as it goes through the neighborhood. I'm curious to see how this area improves it's bike infrastructure in the future.",
            "location": {
                "center": [
                    -122.383,
                    47.668
                ],
                "zoom": 13.7,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0.55,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "charts": [
                {
                    "label": "Ballard",
                    "counts": [
                        9,
                        15,
                        70,
                        209
                    ]
                }
            ],
            "legend": true,
            "neighborhood": "Ballard"
        },
        {
            "id": "georgetown",
            "label": "Georgetown",
            "alignment": "right",
            "title": "Georgetown",
            "description": "Georgetown is a good example of a neighborhood which doesn't meet any of the accessibility thresholds. This doesn't necessarily mean cycling there is impossible, or un-safe, but it highlights the need for improved bike infrastructure in the area.",
            "location": {
                "center": [
                    -122.321,
                    47.547
                ],
                "zoom": 13.8,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0.55,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "neighborhoods",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "charts": [
                {
                    "label": "Georgetown",
                    "counts": [
                        0,
                        0,
                        0,
                        137
                    ]
                }
            ],
            "legend": true,
            "neighborhood": "Georgetown"
        },
        {
            "id": "parks",
            "label": "Parks",
            "alignment": "left",
            "title": "Can you bike to a park?",
            "description": "Parks were evaluated on the same tiers as businesses. It was assumed that park entrances and bike racks would be located near the park-entrance. It should also be noted, many places I would consider bike friendly aren't labeled as such due to SDOT bike racks not being there. Research on park accessibility may not fully capture the actual experience of cyclists.\n\nClick a park to see its distances.",
            "location": {
                "center": [
                    -122.335,
                    47.625
                ],
                "zoom": 10.6,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "parks",
                    "opacity": 0.55,
                    "duration": 500
                },
                {
                    "layer": "park-outline",
                    "opacity": 0.8,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "parks",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "park-outline",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "legend": true
        },
        {
            "id": "conclusion",
            "label": "Conclusion",
            "alignment": "right",
            "title": "What do these patterns tell us?",
            "description": "This data shows that there is a large gap across the city in terms of bike accessibility, with some having really great connectivity while others lack it entirely.\n\nIt's important to note that the research above measured straight-line proximity, not actual route distance. It also doesn't take into account for parking capacity at a given bike rack and that business licenses don't always reflect the actual presence of a public-facing destination.",
            "location": {
                "center": [
                    -122.335,
                    47.625
                ],
                "zoom": 10.6,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "legend": true
        },
        {
            "id": "explore",
            "label": "Explore",
            "alignment": "left",
            "title": "Can you bike there?",
            "description": "Explore the map yourself. Choose a destination type and accessibility tier, or show the routes and racks. Click a business or park to see its name and measured distances. Drag to pan and use the + and − controls to zoom.",
            "location": {
                "center": [
                    -122.335,
                    47.625
                ],
                "zoom": 10.6,
                "pitch": 0,
                "bearing": 0
            },
            "mapAnimation": "flyTo",
            "onChapterEnter": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0.85,
                    "duration": 500
                },
                {
                    "layer": "parks",
                    "opacity": 0.55,
                    "duration": 500
                },
                {
                    "layer": "park-outline",
                    "opacity": 0.8,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0.85,
                    "duration": 500
                }
            ],
            "onChapterExit": [
                {
                    "layer": "bike-plus-network",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "bike-racks",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "parks",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "park-outline",
                    "opacity": 0,
                    "duration": 500
                },
                {
                    "layer": "businesses",
                    "opacity": 0,
                    "duration": 500
                }
            ],
            "legend": true,
            "explorer": true
        }
    ]
};
