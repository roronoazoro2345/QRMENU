import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CustomerMenuComponent, MENU_CATEGORIES, MENU_ITEMS } from './customer-menu';

describe('CustomerMenuComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerMenuComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('provides at least ten dishes in each of five categories', () => {
    expect(MENU_CATEGORIES.length).toBeGreaterThanOrEqual(5);

    for (const category of MENU_CATEGORIES) {
      const categoryItems = MENU_ITEMS.filter((item) => item.category === category.label);
      expect(categoryItems.length).toBeGreaterThanOrEqual(10);
    }
  });

  it('shows dishes directly below the category row after selecting one', () => {
    const fixture = TestBed.createComponent(CustomerMenuComponent);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const categoryButtons = root.querySelectorAll<HTMLButtonElement>('.category-chip');
    expect(categoryButtons).toHaveLength(5);
    expect(root.querySelectorAll('.menu-card')).toHaveLength(0);

    const startersButton = Array.from(categoryButtons).find((button) =>
      button.textContent?.includes('Starters'),
    );

    if (!startersButton) {
      throw new Error('Expected the Starters category button.');
    }

    startersButton.click();
    fixture.detectChanges();
    expect(root.querySelectorAll('.menu-card')).toHaveLength(10);
  });

  it('filters dishes and updates cart quantities and subtotal', () => {
    const fixture = TestBed.createComponent(CustomerMenuComponent);
    const component = fixture.componentInstance;
    const dessert = MENU_ITEMS.find((item) => item.category === 'Desserts');

    expect(component.activeCategory()).toBeNull();
    expect(component.visibleItems()).toHaveLength(0);

    if (!dessert) {
      throw new Error('Expected at least one dessert in the menu.');
    }

    component.selectCategory('Desserts');
    expect(component.visibleItems().length).toBe(10);

    component.addToCart(dessert);
    component.addToCart(dessert);
    expect(component.cartCount()).toBe(2);
    expect(component.subtotal()).toBe(dessert.price * 2);

    component.removeFromCart(dessert.id);
    expect(component.cartCount()).toBe(1);
    expect(component.subtotal()).toBe(dessert.price);
  });
});
