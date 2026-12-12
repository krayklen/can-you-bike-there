Paxton White
Gunwha Oh
GEOG 458
12/10/2026
# Final Project Report
## Introduction
“Can You Bike There?” was created with the purpose of finding new locations across the city which have safe and accessible bike infrastructure with the goal of getting people to explore Seattle in a more active way. The target audience was people who want to bike more, but aren’t sure about the safest ways to do it. That’s why “Can You Bike There?” labels the businesses around Seattle and their proximity to a safe bike path with a place to lock their bike up too.
## Design Idea
The idea was fairly simple, take data on bike paths across the city, bike rack data, and then find data on various businesses and parks and calculate their proximity. After collecting all that data and information, it was important to make sure it could be understood and that new bikers would feel confident on the trails shown for them to bike on. To accomplish this, a storymap was used to show all bike lanes in the city, then highlight each different type of bike lane in order to explain how the lanes which were chosen provide a safe method of transportation by bicycle. 
## Data
All of the data used in the storymap was accessed from the city of Seattle. Most notably, the bike+ network data was used to determine which bike lanes were deemed safe as they went through the cities own checks on passing AAA standards. Other datasets include, Seattle neighborhoods, park boundaries, business license, bike paths, multi-use trails, and SDOT maintained bike rack data. After the geojson files were put into QGIS, a lot of cleaning was done, duplicates were removed, unused columns were removed, and the largest clean was filtering the business license data to only include businesses that people would bike to for leisure. Those categories were food and drink, grocery, shopping, entertainment and recreation.Next, the parks and business tables received 2 columns with which bike+ lane and bike rack were closest to them. The distance to those locations were then calculated in ft, making sure the CRS was set to one that measures distance in US feet
After that each business and park was placed into a category of accessibility based on their distance to the network. The city of Seattle recommends businesses have bike racks within 50ft of the front entrance, and then it was determined that 100ft would mean a location is right next to the bike lane. If a business or park met that criteria it was labeled with an excellent criteria. Within 150ft of a bike rack and 200ft of the bike lane was labeled with good criteria. Within 500ft of both a rack and a lane was moderate and everything else was limited. While there isn’t any strict reason many of these distances were chosen, having to go 500ft off your bike path or to park your bike means the rider is most likely crossing a busy intersection or that the bike infrastructure could be improved in the area regardless. Finally, the data was queried to find statistics on the percentage of businesses and parks which fit into the categories.
As far as the data goes, it’s directly from the city so it has a level of accuracy determined by the city, however there were definitely some things that could have been better for the project. For the bike rack data, only racks that are maintained by the SDOT are included in the dataset, that means that if a business, school, or the park maintains it it’s not shown on the map and can provide a result that is unfair for certain businesses. It was especially unfair for parks which often do have places you can lock your bike up to, one specific case would be the arboretum which got a moderate score eleven though it has a great bike path right through the park.  Also the data on the location of businesses is reliant on their address and not their actual front door, this could have also caused some issues with the distance calculations and caused inaccuracies.
## Reflection
Overall I had a really fun time working on this project and planning out the way I wanted to have the reader go through and explore the data and information made me think in a way I enjoyed. I definitely ran into issues on the way, but I’m familiar with front-end development so I was able to diagnose a lot of the bugs and issues I was having fairly quickly. The part that stood out the most to me was in the end where I found myself using the map as a way to look at where bike infrastructure needs the most improvement across the city. If I had more time, I would have also included the  planned improvements to the bike+ network the city has and show how a lot of the statistics would have changed. I’m definitely going to use this to find a new place to explore across the city and get on my bike with some friends.
## Issues
As far as major issues go I didn’t run into any until the end. GitHub failed to load my website, I looked the issue up on Google and it said that it can get stuck and to contact support, I contacted them and they said the thing I asked help for required a paid subscription. To get around this, I just copied the files and put them into a new repository and the website deployed just fine. This means all my edit history is in a different repository while the final project is in a different one, which isn’t ideal but works.
## Links
### Original Repository:
https://github.com/krayklen/geog458-labs/tree/main/final-project
### Final Repository:
https://github.com/krayklen/can-you-bike-there
### Website Link:
https://krayklen.github.io/can-you-bike-there/
## Data Sources:
Data pulled in December 2026
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::existing-bike-facilities-2
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::bike-plus-network
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::multi-use-trails-seattle-only-2
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::bicycle-racks
- https://data-seattlecitygis.opendata.arcgis.com/datasets/2b2fcf14f20c4e66a3c2c6ed538054ef_0
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::park-boundary-outline
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::neighborhood-map-atlas-neighborhoods

