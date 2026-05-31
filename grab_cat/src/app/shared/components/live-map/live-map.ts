// src/app/shared/components/live-map/live-map.ts

import { AfterViewInit, Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-live-map',
  standalone: true,
  template: `<div class="h-80 overflow-hidden rounded-lg border border-slate-200" id="grabcat-map"></div>`,
  styleUrl: './live-map.css',
})
export class LiveMap implements AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) pickup!: { lat: number; lng: number };
  @Input({ required: true }) dropoff!: { lat: number; lng: number };
  @Input() driverLocation: { lat: number; lng: number } | null = null;

  private map: L.Map | null = null;
  private driverMarker: L.Marker | null = null;

  ngAfterViewInit(): void {
    this.map = L.map('grabcat-map', { zoomControl: true }).setView([this.pickup.lat, this.pickup.lng], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors' }).addTo(this.map);
    L.marker([this.pickup.lat, this.pickup.lng]).addTo(this.map).bindPopup('Pickup');
    L.marker([this.dropoff.lat, this.dropoff.lng]).addTo(this.map).bindPopup('Dropoff');
    this.updateDriver();
  }

  ngOnChanges(_: SimpleChanges): void {
    this.updateDriver();
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }

  private updateDriver(): void {
    if (!this.map || !this.driverLocation) return;
    const latLng: L.LatLngExpression = [this.driverLocation.lat, this.driverLocation.lng];
    if (!this.driverMarker) {
      this.driverMarker = L.marker(latLng).addTo(this.map).bindPopup('Driver');
    } else {
      this.driverMarker.setLatLng(latLng);
    }
  }
}
