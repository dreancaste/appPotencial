import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { GamesModule } from './games/games.module';
import { ReviewsModule } from './reviews/reviews.module';
import { UserGamesModule } from './user-games/user-games.module';
import { AuthModule } from './auth/auth.module';
import { FollowersModule } from './followers/followers.module';

@Module({
  imports: [UsersModule, GamesModule, ReviewsModule, UserGamesModule, AuthModule, FollowersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
