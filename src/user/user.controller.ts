import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

const data = [
  { id: 1, name: 'cal' },
  { id: 2, name: 'Dave' },
  { id: 3, name: 'scott' },
];

@Controller('user')
export class UserController {
  @Get()
  getUsers() {
    return [{ id: 1, name: 'cal' }];
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    const user = data.find((item) => item.id === Number(id));
    return user;
  }

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return { data: createUserDto, message: 'user created' };
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    console.log('id', id);
    let user = data.find((item) => item.id === Number(id));
    console.log('user', user);
    console.log('updateUserDto', updateUserDto);

    let updataData = data.filter((item) => item.id !== Number(id));
    console.log('updataData', updataData);

    if (user) {
      const newUser = {
        ...user,
        ...updateUserDto,
      };

      updataData = [...updataData, newUser];
    }
    return {
      message: 'user updated',
      data: updataData,
    };
  }
}
