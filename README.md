Реализовал **Luma Market** — React Native-приложение для тестового задания с каталогом продуктов, корзиной и оформлением заказа.

Что есть:
- каталог с поиском, категориями и оптимизированным списком;
- корзина, checkout bottom sheet и экран успешного заказа;
- MobX stores, fake backend, аналитика через reaction;
- локализация RU/EN, Reanimated/Gesture Handler;
- единая theme-система, ESLint/Prettier, TypeScript и unit-тесты.

для каталога пытался сгенерировать продукцию с помощью ии, но много проблем с генерацией (1002 товара)
каталог собирается через npm run build:products

Что сделано сверх ТЗ
- Tab Navigator: каталог и корзина отдельными вкладками.
- Welcome screen и Order Success screen.
- Collapsible header каталога, поиск, категории, safe area layout.
- Поиск по товарам, тегам и описанию.
- RU/EN локализация.
- Reanimated + Gesture Handler, swipeable карточки.

![alt text](1.png)
![alt text](2.png)
![alt text](3.png)
![alt text](4.png)