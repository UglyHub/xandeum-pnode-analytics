import React, { useMemo } from 'react';
import { MapPin, Globe, Users } from 'lucide-react';
import './NetworkMap.css';

const NetworkMap = ({ geoData }) => {
  // Group nodes by country
  const countryStats = useMemo(() => {
    const stats = {};
    geoData.forEach(node => {
      if (node.location) {
        const country = node.location.country;
        if (!stats[country]) {
          stats[country] = {
            count: 0,
            cities: new Set(),
            countryCode: node.location.countryCode,
            nodes: []
          };
        }
        stats[country].count++;
        if (node.location.city) {
          stats[country].cities.add(node.location.city);
        }
        stats[country].nodes.push(node);
      }
    });
    
    // Convert sets to arrays and sort by count
    return Object.entries(stats)
      .map(([country, data]) => ({
        country,
        ...data,
        cities: Array.from(data.cities)
      }))
      .sort((a, b) => b.count - a.count);
  }, [geoData]);

  // Get nodes with valid locations
  const mappedNodes = useMemo(() => {
    return geoData.filter(node => node.location && node.location.lat && node.location.lon);
  }, [geoData]);

  const totalMapped = mappedNodes.length;
  const totalCountries = countryStats.length;

  return (
    <div className="network-map-container">
      {/* Stats Header */}
      <div className="map-stats glass-card fade-in">
        <div className="map-stat">
          <div className="map-stat-icon">
            <Globe size={24} />
          </div>
          <div>
            <div className="map-stat-value">{totalCountries}</div>
            <div className="map-stat-label">Countries</div>
          </div>
        </div>

        <div className="map-stat">
          <div className="map-stat-icon">
            <MapPin size={24} />
          </div>
          <div>
            <div className="map-stat-value">{totalMapped}</div>
            <div className="map-stat-label">Mapped Nodes</div>
          </div>
        </div>

        <div className="map-stat">
          <div className="map-stat-icon">
            <Users size={24} />
          </div>
          <div>
            <div className="map-stat-value">
              {countryStats.reduce((sum, c) => sum + c.cities.length, 0)}
            </div>
            <div className="map-stat-label">Cities</div>
          </div>
        </div>
      </div>

      {/* Visual Map Representation */}
      <div className="visual-map glass-card fade-in">
        <h3 className="section-title">
          <Globe size={20} />
          Geographic Distribution
        </h3>
        
        <div className="map-visualization">
          {mappedNodes.map((node, idx) => (
            <div
              key={idx}
              className="map-node"
              style={{
                left: `${((node.location.lon + 180) / 360) * 100}%`,
                top: `${((90 - node.location.lat) / 180) * 100}%`,
                animationDelay: `${idx * 0.05}s`
              }}
              title={`${node.address}
${node.location.city}, ${node.location.country}`}
            >
              <div className="map-node-pulse"></div>
            </div>
          ))}
        </div>

        <div className="map-legend">
          <div className="legend-item">
            <div className="legend-dot online"></div>
            <span>Active pNode</span>
          </div>
          <div className="legend-note mono">
            Hover over nodes for details
          </div>
        </div>
      </div>

      {/* Country List */}
      <div className="country-list glass-card fade-in">
        <h3 className="section-title">
          <MapPin size={20} />
          Nodes by Country
        </h3>
        
        <div className="country-grid">
          {countryStats.map((country, idx) => (
            <div key={country.country} className="country-item">
              <div className="country-header">
                <div className="country-flag">
                  {country.countryCode}
                </div>
                <div className="country-info">
                  <div className="country-name">{country.country}</div>
                  <div className="country-meta">
                    <span className="mono">{country.count} node{country.count !== 1 ? 's' : ''}</span>
                    <span>•</span>
                    <span>{country.cities.length} cit{country.cities.length !== 1 ? 'ies' : 'y'}</span>
                  </div>
                </div>
                <div className="country-count">{country.count}</div>
              </div>

              {/* Cities */}
              {country.cities.length > 0 && (
                <div className="city-list">
                  {country.cities.slice(0, 3).map(city => (
                    <div key={city} className="city-tag">
                      {city}
                    </div>
                  ))}
                  {country.cities.length > 3 && (
                    <div className="city-tag more">
                      +{country.cities.length - 3} more
                    </div>
                  )}
                </div>
              )}

              {/* Node addresses in this country */}
              <details className="country-nodes-details">
                <summary className="mono">
                  Show {country.count} node address{country.count !== 1 ? 'es' : ''}
                </summary>
                <div className="node-addresses">
                  {country.nodes.map(node => (
                    <div key={node.address} className="node-address-item mono">
                      {node.address}
                      {node.location.city && (
                        <span className="node-city">{node.location.city}</span>
                      )}
                    </div>
                  ))}
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NetworkMap;
