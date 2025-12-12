области хранения данных:

- база данных на json-server
- BFF (backend for frontend)
- redux store

сущности приложения:

- пользователь: БД (список пользователей), BFF (сессия текущего), store (отображение в браузере)
- роль пользователя: БД (список статей), BFF (сессия пользователя с ролью), store (использование на клиенте)
- статья: БД (список статей), store (отображение в браузере)
- комментарии: БД (список комментариев), store (отображение в браузере)

таблицы БД:

- пользователи - users: id/ login / password / registed_at / role_id
- роли - roles: id / name
- статьи - posts: id / title / image_url / content / published_at
- комментарии - comments: id / author_id/ post_id/ content/ published_at

схема состояний на BFF:

- сессия текущего пользователя: login / password / role

схема для redux store (на клиенте):

- user: id/ login / roleId / session
- posts: массив post: id / title / imageUrl / publishedAt / commentsCount
- post: id / title / imageUrl / publishedAt / comments: массив comment: id / author / content / publishedAt
- users: массив user: id/ login / password / registedAt / role
